"use client";

import { useSearchParams } from "next/navigation";
import PortalShell from "@/components/PortalShell";
import BrandHeader from "@/components/BrandHeader";
import TableBadge from "@/components/TableBadge";
import PrimaryButton from "@/components/PrimaryButton";
import Link from "next/link";

export default function SuccessPage() {
  const searchParams = useSearchParams();

  const tableId = searchParams.get("tableId");
  const trackingCode = searchParams.get("trackingCode");

  return (
    <PortalShell>
      <BrandHeader />
      {tableId ? <TableBadge label={`Table ${tableId}`} /> : null}

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <h1 className="text-3xl font-semibold text-white mb-4">
          Order Sent to kitchen!
        </h1>

        <div className="mb-4 text-white/80">
          <p>Your order has been recorded successfully.</p>

          <p className="mt-2 text-sm">
            Order Number: <span className="font-semibold">{trackingCode}</span>
          </p>
        </div>

        <Link href={`/track?trackingCode=${trackingCode}`}>
          <PrimaryButton>Track Order</PrimaryButton>
        </Link>
      </div>
    </PortalShell>
  );
}