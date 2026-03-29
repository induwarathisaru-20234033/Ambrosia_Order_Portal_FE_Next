export type MenuCategory = "food" | "drinks";

export interface MenuItem {
  id: number;
  name: string;
  description?: string;
  price: number;
  category: MenuCategory;
  imageUrl?: string;
  isAvailable: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface TableSession {
  tableId: number;
  tableNumber: string;
  isValid: boolean;
  hasActiveReservation: boolean;
  reservationId: number | null;
  reservationName?: string | null;
  guestCount?: number | null;
}

export interface CustomerOrderItemPayload {
  menuItemId: number;
  quantity: number;
}

export interface CreateCustomerOrderPayload {
  tableId: number;
  reservationId?: number | null;
  customerNote?: string;
  items: CustomerOrderItemPayload[];
}

export interface CreateCustomerOrderResponse {
  orderId: number;
  trackingCode: string;
  status: OrderStatus;
}

export type OrderStatus =
  | "OrderReceived"
  | "Preparing"
  | "ReadyToServe"
  | "Served";

export interface TrackingStep {
  name: string;
  completed: boolean;
  current?: boolean;
}

export interface OrderTrackingResponse {
  orderId: number;
  trackingCode: string;
  tableNumber: string;
  status: OrderStatus;
  steps: TrackingStep[];
}

export interface ApiEnvelope<T> {
  data?: T;
  message?: string;
  errors?: string[];
}