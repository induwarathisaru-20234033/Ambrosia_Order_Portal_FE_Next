import { ReactNode } from "react";

export default function PortalShell({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 py-5 sm:px-5">
      <div className="flex min-h-[calc(100vh-2.5rem)] flex-col rounded-[28px] border border-white/10 bg-black/28 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.25)] backdrop-blur-[3px] sm:p-5">
        {children}
      </div>
    </main>
  );
}
