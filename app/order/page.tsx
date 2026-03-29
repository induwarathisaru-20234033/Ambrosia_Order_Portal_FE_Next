"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import PortalShell from "@/components/PortalShell";
import BrandHeader from "@/components/BrandHeader";
import TableBadge from "@/components/TableBadge";
import PrimaryButton from "@/components/PrimaryButton";
import { parseTableId } from "@/lib/helpers";
import { useTableSession } from "@/hooks/useTableSession";
import { useMenu } from "@/hooks/useMenu";
import { useCartContext } from "@/context/CartContext";

export default function OrderPage() {
  const searchParams = useSearchParams();
  const tableId = useMemo(
    () => parseTableId(searchParams.get("tableId")),
    [searchParams],
  );

  const { session } = useTableSession(tableId);
  const { items, loading, error } = useMenu();
  const { items: cartItems, addItem, totalItems } = useCartContext();

  const [activeTab, setActiveTab] = useState<"food" | "drinks">("food");

  const foodItems = items.filter(
    (item) => item.category?.toLowerCase() === "food",
  );

  const drinkItems = items.filter(
    (item) => item.category?.toLowerCase() === "drinks",
  );

  const displayItems = activeTab === "food" ? foodItems : drinkItems;

  const getItemQuantity = (id: number) => {
  const cartItem = cartItems.find((cartItem) => cartItem.id === id);
  return cartItem ? cartItem.quantity : 0;
};

  return (
    <PortalShell>
      <BrandHeader />
      {session ? <TableBadge label={session.tableNumber} /> : null}

      <div className="flex gap-2 pb-4 pt-2">
        <button
          onClick={() => setActiveTab("food")}
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            activeTab === "food"
              ? "bg-amber-600 text-white"
              : "bg-slate-700 text-white"
          }`}
        >
          Food
        </button>

        <button
          onClick={() => setActiveTab("drinks")}
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            activeTab === "drinks"
              ? "bg-amber-600 text-white"
              : "bg-slate-700 text-white"
          }`}
        >
          Drinks
        </button>
      </div>

      {loading ? (
        <p className="text-white">Loading menu...</p>
      ) : error ? (
        <p className="text-red-300">{error}</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 pb-24 md:grid-cols-2">
          {displayItems.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white/10 p-4 text-white backdrop-blur-md"
            >
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="mt-1 text-sm text-white/80">Rs. {item.price}</p>

              <div className="mt-4">
                <button
                  onClick={() =>
                    addItem({
                      id: item.id,
                      name: item.name,
                      price: item.price,
                      category: item.category,
                      isAvailable: item.isAvailable,
                    })
                  }
                  className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-500"
                >
                  {getItemQuantity(item.id) > 0 ? `Added (${getItemQuantity(item.id)})` : "Add"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalItems > 0 ? (
        <div className="sticky bottom-4 mt-4 z-50">
          <Link href={`/cart?tableId=${tableId}`}>
            <PrimaryButton className="w-full">
              View Cart ({totalItems})
            </PrimaryButton>
          </Link>
        </div>
      ) : null}
    </PortalShell>
  );
}