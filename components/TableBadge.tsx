interface TableBadgeProps {
  label: string;
}

export default function TableBadge({ label }: TableBadgeProps) {
  return (
    <div className="self-end rounded-full bg-[#b3895f] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-black/20">
      {label}
    </div>
  );
}
