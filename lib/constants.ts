import { MenuCategory, MenuItem, OrderTrackingResponse } from "@/lib/types";

export const STORAGE_KEYS = {
  cart: "ambrosia-customer-ordering-cart",
  tableSession: "ambrosia-customer-ordering-table-session",
  lastOrder: "ambrosia-customer-ordering-last-order",
};

export const CATEGORY_OPTIONS: Array<{ label: string; value: MenuCategory }> = [
  { label: "Food", value: "food" },
  { label: "Drinks", value: "drinks" },
];

export const DEMO_MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Salad",
    description: "Fresh greens with house dressing",
    price: 1200,
    category: "food",
    isAvailable: true,
  },
  {
    id: 2,
    name: "Grilled Salmon",
    description: "Served with lemon butter sauce",
    price: 3200,
    category: "food",
    isAvailable: true,
  },
  {
    id: 3,
    name: "Bruschetta",
    description: "Tomato, basil and olive oil on toast",
    price: 950,
    category: "food",
    isAvailable: true,
  },
  {
    id: 4,
    name: "Spaghetti",
    description: "Classic pasta with rich tomato sauce",
    price: 1800,
    category: "food",
    isAvailable: true,
  },
  {
    id: 5,
    name: "Chocolate Cake",
    description: "Moist dark chocolate cake slice",
    price: 850,
    category: "food",
    isAvailable: true,
  },
  {
    id: 6,
    name: "Orange Juice",
    description: "Freshly squeezed and chilled",
    price: 650,
    category: "drinks",
    isAvailable: true,
  },
  {
    id: 7,
    name: "Lime Juice",
    description: "Refreshing citrus cooler",
    price: 600,
    category: "drinks",
    isAvailable: true,
  },
  {
    id: 8,
    name: "Mojito Cocktail",
    description: "Minty sparkling signature drink",
    price: 1400,
    category: "drinks",
    isAvailable: true,
  },
  {
    id: 9,
    name: "Iced Coffee",
    description: "Smooth coffee served over ice",
    price: 900,
    category: "drinks",
    isAvailable: true,
  },
];

export const DEMO_TRACKING_BY_STATUS: Record<string, OrderTrackingResponse> = {
  OrderReceived: {
    orderId: 1,
    trackingCode: "AMB-1",
    tableNumber: "Table 05",
    status: "OrderReceived",
    steps: [
      { name: "Order Received", completed: true, current: true },
      { name: "Preparing", completed: false },
      { name: "Ready to Serve", completed: false },
      { name: "Served", completed: false },
    ],
  },
  Preparing: {
    orderId: 1,
    trackingCode: "AMB-1",
    tableNumber: "Table 05",
    status: "Preparing",
    steps: [
      { name: "Order Received", completed: true },
      { name: "Preparing", completed: true, current: true },
      { name: "Ready to Serve", completed: false },
      { name: "Served", completed: false },
    ],
  },
  ReadyToServe: {
    orderId: 1,
    trackingCode: "AMB-1",
    tableNumber: "Table 05",
    status: "ReadyToServe",
    steps: [
      { name: "Order Received", completed: true },
      { name: "Preparing", completed: true },
      { name: "Ready to Serve", completed: true, current: true },
      { name: "Served", completed: false },
    ],
  },
  Served: {
    orderId: 1,
    trackingCode: "AMB-1",
    tableNumber: "Table 05",
    status: "Served",
    steps: [
      { name: "Order Received", completed: true },
      { name: "Preparing", completed: true },
      { name: "Ready to Serve", completed: true },
      { name: "Served", completed: true, current: true },
    ],
  },
};
