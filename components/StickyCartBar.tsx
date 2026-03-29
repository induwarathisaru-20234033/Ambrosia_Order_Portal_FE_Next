import Link from "next/link";

interface StickyCartBarProps {
  href: string;
  label: string;
  badge?: number;
}

export default function StickyCartBar({
  href,
  label,
  badge,
}: StickyCartBarProps) {
  return (
    <div className="mt-auto pt-4">
      <Link
        href={href}
        className="flex items-center justify-center gap-3 rounded-2xl bg-[#b3895f] px-5 py-4 text-base font-semibold text-white shadow-lg shadow-black/25"
      >
        {label}
        {typeof badge === "number" && badge > 0 ? (
          <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-sm">
            {badge}
          </span>
        ) : null}
      </Link>
    </div>
  );
}
