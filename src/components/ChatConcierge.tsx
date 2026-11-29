import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  Heart,
  Plus,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import type { ChatApiResponse, ChatMessage, CoffeeLot, GrindOption, Order } from '../types';
import { OrderStatusCard } from './OrderStatusCard';

interface ChatConciergeProps {
  externalPrompt: { id: number; text: string } | null;
  favoriteIds: string[];
  onToggleFavorite: (coffeeId: string) => void;
  onOrdersMutated: () => void;
  onQuickAddCoffee: (coffee: CoffeeLot, grind: GrindOption) => void;
}

const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  timestamp: 'Ahora',
  text: 'Bienvenido a Sierra Alta Tostadores. Puedo ayudarte a elegir un café de especialidad según tu método de preparación, resolver dudas sobre tueste y envíos, o verificar en tiempo real el estado de tu pedido con tu código (por ejemplo, SA-2026-1042) o tu correo electrónico.',
};

const QUICK_PROMPTS = [
  '¿Cuál es el estado del pedido SA-2026-1042?',
  'Revisar incidencia del pedido SA-2026-1039',
  'Recomiéndame un café para V60',
  '¿Cuáles son los costos y tiempos de envío?',
];

function renderInlineSegments(content: string) {
  const tokens = content.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#141413]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={idx}
          className="font-mono text-[12px] text-[#141413] bg-white px-1.5 py-0.5 rounded border border-[#E5E4DF] tabular-nums"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={idx} className="h-1" />;
        }

        const leadingSpaces = line.length - line.trimStart().length;
        const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('* ');
        const content = isBullet ? trimmed.slice(2) : trimmed;

        if (isBullet) {
          return (
            <div
              key={idx}
              className={`flex items-start gap-2 ${
                leadingSpaces >= 2 ? 'pl-5' : 'pl-1'
              }`}
            >
              <span aria-hidden="true" className="text-[#1B4332] select-none">
                ·
              </span>
              <span className="leading-relaxed">
                {renderInlineSegments(content)}
              </span>
            </div>
          );
        }

        return (
          <p key={idx} className="leading-relaxed">
            {renderInlineSegments(content)}
          </p>
        );
      })}
    </div>
  );
}

function getCurrentTimeLabel(): string {
  return new Date().toLocaleTimeString('es-CO', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function ChatConcierge({
  externalPrompt,
  favoriteIds,
  onToggleFavorite,
  onOrdersMutated,
  onQuickAddCoffee,
}: ChatConciergeProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    INITIAL_ASSISTANT_MESSAGE,
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const lastProcessedExternalId = useRef<number>(0);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  async function sendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    setLastFailedPrompt(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: getCurrentTimeLabel(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    try {
      const historyPayload = messages
        .filter((m) => !m.isError && m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      const data = (await res.json()) as Partial<ChatApiResponse> & {
        error?: string;
      };

      if (!res.ok) {
        throw new Error(
          data.error ||
            'No pudimos obtener respuesta del asistente en este momento.'
        );
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: data.reply || 'Consulta completada.',
        timestamp: getCurrentTimeLabel(),
        referencedOrders: Array.isArray(data.referencedOrders)
          ? data.referencedOrders
          : [],
        referencedCoffees: Array.isArray(data.referencedCoffees)
          ? data.referencedCoffees
          : [],
      };

      setMessages((prev) => [...prev, assistantMsg]);

      if (
        Array.isArray(data.toolsUsed) &&
        data.toolsUsed.includes('reprogramar_entrega_pedido')
      ) {
        onOrdersMutated();
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Error de conexión al consultar el asistente.';
      setLastFailedPrompt(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          text: errorMessage,
          timestamp: getCurrentTimeLabel(),
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (
      externalPrompt &&
      externalPrompt.id !== lastProcessedExternalId.current
    ) {
      lastProcessedExternalId.current = externalPrompt.id;
      void sendMessage(externalPrompt.text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalPrompt]);

  function handleResetChat() {
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
    setLastFailedPrompt(null);
    setInput('');
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  return (
    <section
      aria-label="Asistente conversacional de Sierra Alta"
      className="bg-white border border-[#E5E4DF] rounded-xl flex flex-col h-[620px] lg:h-[650px] overflow-hidden"
    >
      {/* Chat Header */}
      <div className="px-5 py-4 border-b border-[#E5E4DF] flex items-center justify-between gap-4 shrink-0">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#141413]">
            Asistente de Sierra Alta
          </h2>
          <p className="text-xs text-[#575652]">
            Consultas de café de especialidad · Verificación de pedidos en línea
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetChat}
          disabled={isLoading || messages.length <= 1}
          className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-[#575652] hover:text-[#141413] hover:bg-[#F7F7F5] disabled:opacity-40 disabled:pointer-events-none rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          <span>Reiniciar</span>
        </button>
      </div>

      {/* Message Stream */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto px-5 py-5 space-y-5 chat-scroll"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.role === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div className="flex items-center gap-2 mb-1 text-[11px] text-[#73716B]">
              <span>{msg.role === 'user' ? 'Tú' : 'Sierra Alta'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{msg.timestamp}</span>
            </div>

            <div
              className={`max-w-[92%] sm:max-w-[88%] rounded-lg px-4 py-3 text-sm ${
                msg.role === 'user'
                  ? 'bg-[#1B4332] text-white'
                  : msg.isError
                    ? 'bg-[#FDF4F4] border border-[#F0D5D5] text-[#7F2323]'
                    : 'bg-[#F7F7F5] text-[#292826]'
              }`}
            >
              {msg.isError ? (
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-[#9B2C2C]" />
                    <p className="leading-relaxed">{msg.text}</p>
                  </div>
                  {lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={() => void sendMessage(lastFailedPrompt)}
                      className="text-xs font-medium underline underline-offset-2 text-[#7F2323] hover:text-[#141413] cursor-pointer"
                    >
                      Reintentar consulta
                    </button>
                  )}
                </div>
              ) : msg.role === 'user' ? (
                <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              ) : (
                renderFormattedText(msg.text)
              )}
            </div>

            {/* Inline verified Order Status Cards */}
            {msg.referencedOrders && msg.referencedOrders.length > 0 && (
              <div className="w-full max-w-[96%] mt-3 space-y-3">
                {msg.referencedOrders.map((order: Order) => (
                  <OrderStatusCard
                    key={`${msg.id}-${order.code}`}
                    order={order}
                    compact
                    onAskInChat={
                      order.status === 'incidencia'
                        ? (prompt) => void sendMessage(prompt)
                        : undefined
                    }
                  />
                ))}
              </div>
            )}

            {/* Inline Coffee Catalog Recommendations */}
            {msg.referencedCoffees && msg.referencedCoffees.length > 0 && (
              <div className="w-full max-w-[96%] mt-3 divide-y divide-[#E5E4DF] border border-[#E5E4DF] rounded-lg bg-[#FAFAF8] overflow-hidden">
                {msg.referencedCoffees.map((coffee) => (
                  <div
                    key={`${msg.id}-${coffee.id}`}
                    className="p-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] text-[#73716B]">
                        <span>{coffee.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>{coffee.process}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {coffee.scaScore} SCA
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#141413] truncate mt-0.5">
                        {coffee.name}
                      </p>
                      <p className="text-xs text-[#575652] truncate mt-0.5">
                        {coffee.tastingNotes.join(' · ')}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-sm font-medium text-[#141413] tabular-nums mr-1">
                        ${coffee.priceUsd.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        aria-pressed={favoriteIds.includes(coffee.id)}
                        aria-label={
                          favoriteIds.includes(coffee.id)
                            ? `Quitar ${coffee.name} de favoritos`
                            : `Guardar ${coffee.name} en favoritos`
                        }
                        onClick={() => onToggleFavorite(coffee.id)}
                        className="w-9 h-9 inline-flex items-center justify-center bg-white border border-[#E5E4DF] hover:border-[#1B4332] rounded-md transition-colors shrink-0 cursor-pointer"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            favoriteIds.includes(coffee.id)
                              ? 'fill-[#1B4332] text-[#1B4332]'
                              : 'text-[#575652]'
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onQuickAddCoffee(coffee, 'Grano entero')
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] text-xs font-medium text-[#1B4332] bg-white border border-[#1B4332]/25 hover:bg-[#1B4332] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Agregar</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex flex-col items-start">
            <span className="text-[11px] text-[#73716B] mb-1">Sierra Alta</span>
            <div className="bg-[#F7F7F5] rounded-lg px-4 py-3 text-sm text-[#575652]">
              Consultando catálogo y estado de pedidos...
            </div>
          </div>
        )}
      </div>

      {/* Quick inquiry suggestions */}
      <div className="px-5 py-2.5 border-t border-[#E5E4DF] bg-[#FAFAF8] shrink-0">
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isLoading}
              onClick={() => void sendMessage(prompt)}
              className="px-3 py-1.5 min-h-[34px] text-xs font-medium text-[#292826] bg-white border border-[#E5E4DF] hover:border-[#1B4332]/40 hover:text-[#1B4332] rounded-md transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input Composer */}
      <form
        onSubmit={handleFormSubmit}
        className="p-4 border-t border-[#E5E4DF] bg-white flex items-center gap-2.5 shrink-0"
      >
        <label htmlFor="chat-input" className="sr-only">
          Escribe tu consulta sobre café o estado de pedido
        </label>
        <input
          id="chat-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
          placeholder="Pregunta por un café o ingresa tu código de pedido (ej. SA-2026-1042)..."
          className="flex-1 min-w-0 h-11 px-3.5 text-sm bg-[#F7F7F5] border border-[#E5E4DF] rounded-lg text-[#141413] placeholder:text-[#73716B] focus:outline-none focus:border-[#1B4332] focus:bg-white transition-colors"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label="Enviar consulta"
          className="h-11 px-4 inline-flex items-center justify-center gap-1.5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] disabled:opacity-45 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
        >
          <span className="hidden sm:inline">Enviar</span>
          <ArrowUp className="w-4 h-4 shrink-0" />
        </button>
      </form>
    </section>
  );
}
