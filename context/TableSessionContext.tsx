"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import { TableSession } from "@/lib/types";

interface TableSessionContextValue {
  session: TableSession | null;
  setSession: (session: TableSession | null) => void;
}

const TableSessionContext = createContext<TableSessionContextValue | undefined>(
  undefined,
);

export function TableSessionProvider({ children }: { children: ReactNode }) {
  const [session, setSessionState] = useState<TableSession | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEYS.tableSession);
    if (stored) {
      try {
        setSessionState(JSON.parse(stored) as TableSession);
      } catch {
        window.localStorage.removeItem(STORAGE_KEYS.tableSession);
      }
    }
  }, []);

  const value = useMemo<TableSessionContextValue>(
    () => ({
      session,
      setSession: (nextSession) => {
        setSessionState(nextSession);
        if (nextSession) {
          window.localStorage.setItem(
            STORAGE_KEYS.tableSession,
            JSON.stringify(nextSession),
          );
        } else {
          window.localStorage.removeItem(STORAGE_KEYS.tableSession);
        }
      },
    }),
    [session],
  );

  return (
    <TableSessionContext.Provider value={value}>
      {children}
    </TableSessionContext.Provider>
  );
}

export function useTableSessionContext() {
  const context = useContext(TableSessionContext);
  if (!context) {
    throw new Error("useTableSessionContext must be used within provider");
  }

  return context;
}
