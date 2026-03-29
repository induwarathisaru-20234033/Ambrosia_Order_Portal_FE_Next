"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import BrandHeader from "@/components/BrandHeader";
import EmptyState from "@/components/EmptyState";
import LoadingScreen from "@/components/LoadingScreen";
import PortalShell from "@/components/PortalShell";
import PrimaryButton from "@/components/PrimaryButton";
import TableBadge from "@/components/TableBadge";
import { parseTableId } from "@/lib/helpers";
import { useTableSession } from "@/hooks/useTableSession";

export default function HomePage() {
  const searchParams = useSearchParams();
  const tableId = useMemo(
    () => parseTableId(searchParams.get("tableId")),
    [searchParams],
  );
  const { session, loading, error } = useTableSession(tableId);

  return (
    <PortalShell>
      <BrandHeader />
      {session ? <TableBadge label={session.tableNumber} /> : null}

      {loading ? <LoadingScreen message="Checking your table session..." /> : null}

      {!loading && (error || !session || !session.isValid) ? (
        <EmptyState
          title="Invalid QR code"
          description="This ordering link does not contain a valid table. Please scan the QR code again."
        />
      ) : null}

      {!loading && session?.isValid ? (
        <div className="flex flex-1 flex-col justify-center pb-6 pt-6 text-center">
          <div className="mx-auto max-w-xs">
            <h1 className="text-4xl font-semibold leading-tight text-white">
              {session.hasActiveReservation
                ? `Welcome ${session.reservationName ?? "Guest"}`
                : "Welcome, Scan, Order and Relax"}
            </h1>

            <p className="mt-4 text-sm text-white/75">
              {session.hasActiveReservation
                ? `Reservation found for ${session.guestCount ?? "your"} guests.`
                : "No reservation linked right now. You can continue as a walk-in guest."}
            </p>
          </div>

          <div className="mt-8 flex justify-center">
            <Link href={`/order?tableId=${session.tableId}`}>
              <PrimaryButton>View Menu</PrimaryButton>
            </Link>
          </div>
        </div>
      ) : null}
    </PortalShell>
  );
}