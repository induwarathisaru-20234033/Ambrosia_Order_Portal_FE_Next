# Backend Changes Needed for Customer Ordering Portal

## Goal
Support QR-based customer ordering with reservation-linked orders.

## Recommended new endpoints

### 1. Validate scanned table / get active reservation
`GET /api/customer/session/table/{tableId}`

Response example:
```json
{
  "tableId": 5,
  "tableNumber": "Table 05",
  "isValid": true,
  "hasActiveReservation": true,
  "reservationId": 12,
  "reservationName": "Reserved Guest",
  "guestCount": 4
}
```

### 2. Customer-visible menu
`GET /api/customer/menu?category=food`

Return only active / available menu items.

### 3. Create customer order
`POST /api/customer/orders`

Request:
```json
{
  "tableId": 5,
  "reservationId": 12,
  "customerNote": "Less spicy",
  "items": [
    { "menuItemId": 1, "quantity": 2 },
    { "menuItemId": 7, "quantity": 1 }
  ]
}
```

### 4. Simplified tracking endpoint
`GET /api/customer/orders/{orderId}/tracking`

## Order model changes
Add if missing:
- `ReservationId` nullable
- `CustomerNote` nullable
- `OrderSource` with value like `QR`
- optional `TrackingCode`

## Business rules
- If active reservation exists for scanned table, attach order to that reservation.
- If no active reservation exists, still allow order as walk-in.
- Customer portal must use public-safe APIs, not admin-only order endpoints.
- Reservation match should be based on active reservation assigned to the table.

## Suggested controller split
- `CustomerSessionController`
- `CustomerMenuController`
- `CustomerOrdersController`
