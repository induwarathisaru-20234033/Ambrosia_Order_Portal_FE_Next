"use client";

import { ReactNode } from "react";
import { CartProvider } from "@/context/CartContext";
import { TableSessionProvider } from "@/context/TableSessionContext";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <TableSessionProvider>
      <CartProvider>{children}</CartProvider>
    </TableSessionProvider>
  );
}
