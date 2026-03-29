"use client";

import { useEffect, useState } from "react";
import { getTableSession } from "@/lib/api";
import { useTableSessionContext } from "@/context/TableSessionContext";

export function useTableSession(tableId: number | null) {
  const { session, setSession } = useTableSessionContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadSession() {
      if (!tableId) {
        setError("Table information is missing from the QR code.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const response = await getTableSession(tableId);

        if (active) {
          setSession(response);
        }
      } catch (err: any) {
        console.error("Table session error:", err);

        if (active) {
          setError(err?.message || "We could not validate this table right now.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (!session || session.tableId !== tableId) {
      void loadSession();
    } else {
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [tableId, session, setSession]);

  return {
    session: session?.tableId === tableId ? session : null,
    loading,
    error,
  };
}