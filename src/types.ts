export type CoffeeProcess = 'Lavado' | 'Natural' | 'Descafeinado' | 'Reserva';

export type GrindOption =
  | 'Grano entero'
  | 'Filtro V60 / Chemex'
  | 'Prensa francesa'
  | 'Espresso';

export interface CoffeeLot {
  id: string;
  slug: string;
  name: string;
  region: string;
  farm: string;
  producer: string;
  altitude: string;
  varietal: string;
  process: CoffeeProcess;
  processDetail: string;
  roastLevel: 'Claro' | 'Claro-Medio' | 'Medio';
  scaScore: number;
  tastingNotes: string[];
  brewMethods: string[];
  brewRecipe: {
    method: string;
    dose: string;
    water: string;
    temperature: string;
    time: string;
  };
  weightGrams: number;
  priceUsd: number;
  stock: number;
  harvestSeason: string;
  isReserve?: boolean;
  imageUrl: string;
  description: string;
}

export type OrderStatus =
  | 'confirmado'
  | 'en_tueste'
  | 'empacado'
  | 'en_transito'
  | 'entregado'
  | 'incidencia';

export interface OrderTimelineStep {
  key: 'confirmado' | 'en_tueste' | 'empacado' | 'en_transito' | 'entregado';
  label: string;
  completed: boolean;
  current: boolean;
  timestamp?: string;
  detail?: string;
}

export interface OrderItem {
  coffeeId: string;
  coffeeName: string;
  grind: GrindOption;
  weightGrams: number;
  quantity: number;
  unitPriceUsd: number;
}

export interface Order {
  code: string;
  customerName: string;
  customerEmail: string;
  city: string;
  address: string;
  status: OrderStatus;
  statusLabel: string;
  createdAt: string;
  roastDate: string;
  estimatedDelivery: string;
  deliveredAt?: string;
  carrier: string;
  trackingNumber?: string;
  shippingMethod: 'Estándar' | 'Express';
  shippingCostUsd: number;
  subtotalUsd: number;
  totalUsd: number;
  lastUpdate: string;
  incidentNote?: string;
  items: OrderItem[];
  timeline: OrderTimelineStep[];
}

export interface CartItem {
  coffee: CoffeeLot;
  grind: GrindOption;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  referencedOrders?: Order[];
  referencedCoffees?: CoffeeLot[];
  isError?: boolean;
}

export interface ChatApiResponse {
  reply: string;
  referencedOrders: Order[];
  referencedCoffees: CoffeeLot[];
  toolsUsed: string[];
}

export interface CompanyInfo {
  name: string;
  foundedYear: number;
  headquarters: string;
  roasterModel: string;
  roastingSchedule: string;
  supportHours: string;
  email: string;
  phone: string;
  shipping: {
    standardDays: string;
    standardCostUsd: number;
    freeShippingThresholdUsd: number;
    expressDays: string;
    expressCostUsd: number;
    coverage: string;
  };
  freshnessPolicy: string;
  returnsPolicy: string;
  wholesaleInfo: string;
  subscriptionsInfo: string;
  grindGuide: Record<GrindOption, string>;
}
