"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import BrandHeader from "@/components/BrandHeader";
import CartItemCard from "@/components/CartItemCard";
import EmptyState from "@/components/EmptyState";
import PortalShell from "@/components/PortalShell";
import PrimaryButton from "@/components/PrimaryButton";
import TableBadge from "@/components/TableBadge";
import { useCartContext } from "@/context/CartContext";
import { useTableSession } from "@/hooks/useTableSession";
import { useCreateCustomerOrder } from "@/hooks/useCreateCustomerOrder";
import { STORAGE_KEYS } from "@/lib/constants";
import { formatCurrency, parseTableId } from "@/lib/helpers";

export default function CartPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tableId = useMemo(
    () => parseTableId(searchParams.get("tableId")),
    [searchParams],
  );

  const { session } = useTableSession(tableId);
  const { items, addItem, decreaseItem, totalAmount, clearCart } =
    useCartContext();
  const { submitOrder, loading, error } = useCreateCustomerOrder();
  const [customerNote, setCustomerNote] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!session || items.length === 0) {
      return;
    }

    const response = await submitOrder({
      tableId: session.tableId,
      reservationId: session.reservationId,
      customerNote: customerNote.trim() || undefined,
      items: items.map((item) => ({
        menuItemId: item.id,
        quantity: item.quantity,
      })),
    });

    if (!response) {
      return;
    }

    window.localStorage.setItem(
      STORAGE_KEYS.lastOrder,
      JSON.stringify(response),
    );
    clearCart();
    router.push(
      `/success?tableId=${session.tableId}&orderId=${response.orderId}&trackingCode=${response.trackingCode}`,
    );
  }

  return (
    <PortalShell>
      <BrandHeader />
      {session ? <TableBadge label={session.tableNumber} /> : null}

      <div className="mt-2 rounded-[26px] bg-black/16 px-4 py-3 text-center backdrop-blur-sm">
        <p className="text-3xl font-semibold text-white">My Cart</p>
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          description="Add menu items first to place an order."
          action={
            <Link href={`/order?tableId=${tableId ?? ""}`}>
              <PrimaryButton>Back to Menu</PrimaryButton>
            </Link>
          }
        />
      ) : (
        <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
          <div className="portal-scrollbar mt-5 flex-1 space-y-3 overflow-y-auto pr-1">
            {items.map((item) => (
              <CartItemCard
                key={item.id}
                item={item}
                onIncrease={() =>
                  addItem({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    category: item.category,
                    isAvailable: item.isAvailable,
                  })
                }
                onDecrease={() => decreaseItem(item.id)}
              />
            ))}

            <div className="rounded-[24px] bg-white/90 p-4 text-[#352d26] shadow-lg shadow-black/10">
              <label className="mb-2 block text-sm font-semibold text-[#352d26]">
                Special note
              </label>
              <textarea
                value={customerNote}
                onChange={(event) => setCustomerNote(event.target.value)}
                placeholder="Less spicy, no onions, serve later..."
                className="min-h-24 w-full rounded-2xl border border-[#d4c6b4] bg-white px-3 py-3 text-sm outline-none ring-0 placeholder:text-[#9b8f81]"
              />
            </div>
          </div>

          <div className="mt-4 rounded-[24px] bg-black/28 px-4 py-4 text-white backdrop-blur-sm">
            <div className="flex items-center justify-between text-sm">
              <span>Total</span>
              <span className="text-lg font-semibold">
                {formatCurrency(totalAmount)}
              </span>
            </div>
            {error ? <p className="mt-2 text-xs text-red-200">{error}</p> : null}
          </div>

          <div className="mt-4 grid gap-3">
            <PrimaryButton type="submit" disabled={loading}>
              {loading ? "Placing Order..." : "Place Order"}
            </PrimaryButton>
            <Link
              href={`/order?tableId=${tableId ?? ""}`}
              className="text-center text-xs text-white/75"
            >
              Continue browsing menu
            </Link>
          </div>
        </form>
      )}
    </PortalShell>
  );
}