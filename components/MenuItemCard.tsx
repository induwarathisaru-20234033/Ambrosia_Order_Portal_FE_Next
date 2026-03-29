import { MenuItem } from "@/lib/types";
import { formatCurrency } from "@/lib/helpers";

interface MenuItemCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}

export default function MenuItemCard({ item, onAdd }: MenuItemCardProps) {
  return (
    <div className="rounded-[24px] bg-white/90 p-3 text-[#352d26] shadow-lg shadow-black/10">
      <div className="mb-3 flex h-20 items-center justify-center rounded-[18px] bg-gradient-to-br from-[#f0eadf] to-[#e3ded5] text-center text-xs font-semibold text-[#7a6446]">
        {item.name}
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-semibold leading-tight">{item.name}</h3>
        <p className="min-h-9 text-[11px] text-[#6c6258]">
          {item.description ?? "Freshly prepared for your table."}
        </p>
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-xs font-semibold text-[#8f673b]">
            {formatCurrency(item.price)}
          </span>
          <button
            type="button"
            onClick={() => onAdd(item)}
            className="rounded-full bg-[#b3895f] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#9d774f]"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
