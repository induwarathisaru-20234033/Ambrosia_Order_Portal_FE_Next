"use client";

import { useEffect, useState } from "react";
import { getOrderTracking } from "@/lib/api";
import { OrderTrackingResponse } from "@/lib/types";

export function useTrackCustomerOrder(orderId: string) {
  const [tracking, setTracking] = useState<OrderTrackingResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadTracking() {
      try {
        setLoading(true);
        setError(null);
        const response = await getOrderTracking(orderId);
        if (active) {
          setTracking(response);
        }
      } catch {
        if (active) {
          setError("Unable to fetch tracking details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadTracking();
    const interval = window.setInterval(() => {
      void loadTracking();
    }, 10000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, [orderId]);

  return { tracking, loading, error };
}
