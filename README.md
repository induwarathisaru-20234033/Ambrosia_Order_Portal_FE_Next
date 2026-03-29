# Ambrosia Customer Ordering Portal FE

A separate mobile-first Next.js frontend for QR-based table ordering in the Ambrosia restaurant management system.

## Features

- QR entry with `tableId`
- Welcome screen for table session
- Reservation-aware customer ordering flow
- Food and drinks menu tabs
- Cart with quantity controls and customer notes
- Order success screen
- Order tracking screen
- Mobile-first UI inspired by the customer reservation portal
- API fallback demo data for local UI testing

## Run locally

```bash
npm install
npm run dev
```

Create a `.env.local` if needed:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5153
```

## QR flow

Recommended table QR format:

```txt
https://your-domain.com/?tableId=5
```

## Customer APIs expected

- `GET /api/customer/session/table/{tableId}`
- `GET /api/customer/menu?category=food`
- `POST /api/customer/orders`
- `GET /api/customer/orders/{orderId}/tracking`

## Notes

- The app currently includes demo fallback responses so the UI can still run before backend work is finished.
- Replace fallback logic in `lib/api.ts` once the backend endpoints are ready.
