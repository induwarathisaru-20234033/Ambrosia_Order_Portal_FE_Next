import axios from "axios";
import {
  CreateCustomerOrderPayload,
  CreateCustomerOrderResponse,
  MenuCategory,
  MenuItem,
  OrderTrackingResponse,
  TableSession,
} from "@/lib/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_API;

function normalizeCategory(category: string): MenuCategory {
  const value = category.toLowerCase();

  if (value === "drinks" || value === "drink" || value === "beverage") {
    return "drinks";
  }

  return "food";
}

export async function getCustomerMenu(): Promise<MenuItem[]> {
  const response = await axios.get(`${API_BASE_URL}menu`, {
    params: { isAvailable: true },
    timeout: 8000,
  });

  const rawItems = response.data?.data ?? response.data;

  if (!Array.isArray(rawItems)) {
    throw new Error("Invalid menu response");
  }

  return rawItems.map((item: any) => ({
    id: item.id,
    name: item.name,
    description: item.description,
    price: item.price,
    category: normalizeCategory(item.category),
    imageUrl: item.imageUrl,
    isAvailable: item.isAvailable,
  }));
}

export async function getTableSession(tableId: number): Promise<TableSession> {
  const tableResponse = await axios.get(`${API_BASE_URL}Tables`, {
    timeout: 8000,
  });

  const tables = tableResponse.data?.data ?? tableResponse.data;

  if (!Array.isArray(tables)) {
    throw new Error("Invalid tables response");
  }

  const matchedTable = tables.find((table: any) => table.id === tableId);

  if (!matchedTable) {
    throw new Error("Table not found");
  }

  const session: TableSession = {
    tableId: matchedTable.id,
    tableNumber: matchedTable.tableName,
    isValid: true,
    hasActiveReservation: false,
    reservationId: null,
    reservationName: null,
    guestCount: null,
  };

  const today = new Date().toISOString().split("T")[0];

  try {
    const reservationResponse = await axios.get(
      `${API_BASE_URL}Reservations/table/${tableId}/date/${today}`,
      { timeout: 5000 },
    );

    const reservations = reservationResponse.data?.data ?? [];

    if (Array.isArray(reservations) && reservations.length > 0) {
      const reservation = reservations[0];
      session.hasActiveReservation = true;
      session.reservationId = reservation.id ?? null;
      session.reservationName = reservation.customerDetail?.name ?? null;
      session.guestCount = reservation.partySize ?? null;
    }
  } catch (error) {
    console.warn("Reservation lookup skipped:", error);
  }

  return session;
}

export async function createCustomerOrder(
  payload: CreateCustomerOrderPayload,
): Promise<CreateCustomerOrderResponse> {
  const createResponse = await axios.post(
    `${API_BASE_URL}orders`,
    {
      tableId: payload.tableId,
      items: payload.items.map((item) => ({
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        specialInstructions: payload.customerNote ?? "",
      })),
      isDraft: true,
    },
    { timeout: 8000 },
  );

  const createdOrder = createResponse.data?.data ?? createResponse.data;

  if (!createdOrder?.id) {
    throw new Error("Failed to create order draft");
  }

  await axios.post(
    `${API_BASE_URL}orders/${createdOrder.id}/send-to-kds`,
    {
      orderId: createdOrder.id,
      tableId: payload.tableId,
    },
    { timeout: 8000 },
  );

  return {
    orderId: createdOrder.id,
    trackingCode: createdOrder.orderNumber ?? `ORD-${createdOrder.id}`,
    status: "OrderReceived",
  };
}

export async function getOrderTracking(
  orderId: number,
): Promise<OrderTrackingResponse> {
  const response = await axios.get(`${API_BASE_URL}orders/${orderId}`, {
    timeout: 8000,
  });

  const order = response.data?.data ?? response.data;

  const statusMap: Record<number, OrderTrackingResponse["status"]> = {
    1: "OrderReceived",
    2: "Preparing",
    3: "ReadyToServe",
    4: "Served",
  };

  const status = statusMap[order.orderStatus] ?? "OrderReceived";

  return {
    orderId: order.id,
    trackingCode: order.orderNumber ?? `ORD-${order.id}`,
    tableNumber: order.tableName ?? `Table ${order.tableId}`,
    status,
    steps: [
      {
        name: "Order Received",
        completed: true,
        current: status === "OrderReceived",
      },
      {
        name: "Preparing",
        completed: status === "Preparing" || status === "ReadyToServe" || status === "Served",
        current: status === "Preparing",
      },
      {
        name: "Ready to Serve",
        completed: status === "ReadyToServe" || status === "Served",
        current: status === "ReadyToServe",
      },
      {
        name: "Served",
        completed: status === "Served",
        current: status === "Served",
      },
    ],
  };
}