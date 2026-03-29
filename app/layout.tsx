import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/context/AppProviders";
import { CartProvider } from "@/context/CartContext";
import { TableSessionProvider } from "@/context/TableSessionContext";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ambrosia Customer Ordering Portal",
  description: "Mobile-first QR ordering portal for Ambrosia restaurant customers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <TableSessionProvider>
          <CartProvider>{children}</CartProvider>
        </TableSessionProvider>
      </body>
    </html>
  );
}
