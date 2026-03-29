import { ReactNode } from "react";

export default function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="rounded-[26px] bg-black/35 px-6 py-8 text-center backdrop-blur-sm">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <p className="mt-2 max-w-xs text-sm text-white/75">{description}</p>
        {action ? <div className="mt-5">{action}</div> : null}
      </div>
    </div>
  );
}
