"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import BrandHeader from "@/components/BrandHeader";
import EmptyState from "@/components/EmptyState";
import LoadingScreen from "@/components/LoadingScreen";
import OrderStepper from "@/components/OrderStepper";
import PortalShell from "@/components/PortalShell";
import PrimaryButton from "@/components/PrimaryButton";
import TableBadge from "@/components/TableBadge";
import { useTrackCustomerOrder } from "@/hooks/useTrackCustomerOrder";

export default function TrackOrderPage() {
  const params = useParams<{ orderId: string }>();
  const searchParams = useSearchParams();
  const tableId = searchParams.get("tableId");
  const { tracking, loading, error } = useTrackCustomerOrder(params.orderId);

  return (
    <PortalShell>
      <BrandHeader />
      {tableId ? <TableBadge label={`Table ${String(tableId).padStart(2, "0")}`} /> : null}

      <div className="mt-2 rounded-[26px] bg-black/16 px-4 py-3 text-center backdrop-blur-sm">
        <p className="text-3xl font-semibold text-white">Track Order</p>
      </div>

      {loading ? <LoadingScreen message="Checking your latest order status..." /> : null}

      {!loading && error ? (
        <EmptyState title="Tracking unavailable" description={error} />
      ) : null}

      {!loading && tracking ? (
        <div className="flex flex-1 flex-col pt-6">
          <div className="rounded-[24px] bg-black/30 px-4 py-5 text-center text-white backdrop-blur-sm">
            <h2 className="text-2xl font-semibold">{tracking.trackingCode}</h2>
            <p className="mt-2 text-sm text-white/75">{tracking.tableNumber}</p>
            <p className="mt-3 text-base font-semibold text-[#efb05f]">
              {tracking.status === "ReadyToServe"
                ? "Ready to Serve"
                : tracking.status.replace(/([A-Z])/g, " $1").trim()}
            </p>
          </div>

          <div className="mt-5 rounded-[24px] bg-black/22 px-4 py-3 backdrop-blur-sm">
            <OrderStepper steps={tracking.steps} />
          </div>

          <div className="mt-auto pt-4">
            <Link href={`/order?tableId=${tableId ?? ""}`}>
              <PrimaryButton className="w-full">Order More</PrimaryButton>
            </Link>
          </div>
        </div>
      ) : null}
    </PortalShell>
  );
}
