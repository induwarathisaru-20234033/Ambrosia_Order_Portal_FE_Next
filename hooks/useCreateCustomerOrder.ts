"use client";

import { useState } from "react";
import { createCustomerOrder } from "@/lib/api";
import {
  CreateCustomerOrderPayload,
  CreateCustomerOrderResponse,
} from "@/lib/types";

export function useCreateCustomerOrder() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submitOrder(
    payload: CreateCustomerOrderPayload,
  ): Promise<CreateCustomerOrderResponse | null> {
    try {
      setLoading(true);
      setError(null);

      console.log("Submitting order payload:", payload);

      const response = await createCustomerOrder(payload);

      console.log("Order created successfully:", response);

      return response;
    } catch (err: any) {
      console.error("Order error:", err);

      // Better error message handling
      if (err?.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Unable to place your order right now.");
      }

      return null;
    } finally {
      setLoading(false);
    }
  }

  return { submitOrder, loading, error };
}