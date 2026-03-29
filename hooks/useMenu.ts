"use client";

import { useEffect, useState } from "react";
import { getCustomerMenu } from "@/lib/api";
import { MenuItem } from "@/lib/types";

export function useMenu() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMenu() {
      try {
        setLoading(true);
        setError(null);
        const data = await getCustomerMenu();
        setItems(data);
      } catch (err: any) {
        console.error("Menu fetch error:", err);
        setError("Failed to load menu");
      } finally {
        setLoading(false);
      }
    }

    void fetchMenu();
  }, []);

  return { items, loading, error };
}