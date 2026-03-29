import { CartItem } from "@/lib/types";
import { formatCurrency } from "@/lib/helpers";

interface CartItemCardProps {
  item: CartItem;
  onIncrease: () => void;
  onDecrease: () => void;
}

export default function CartItemCard({
  item,
  onIncrease,
  onDecrease,
}: CartItemCardProps) {
  return (
    <div className="rounded-[24px] bg-white/92 p-4 text-[#352d26] shadow-lg shadow-black/10">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">{item.name}</h3>
          <p className="mt-1 text-xs text-[#6c6258]">
            {formatCurrency(item.price)} each
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onIncrease}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#efb05f] text-lg font-bold text-white"
            aria-label={`Increase ${item.name}`}
          >
            +
          </button>
          <button
            type="button"
            onClick={onDecrease}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#efb05f] text-lg font-bold text-white"
            aria-label={`Decrease ${item.name}`}
          >
            −
          </button>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#8f673b]">
        <span>Quantity: {item.quantity}</span>
        <span>{formatCurrency(item.quantity * item.price)}</span>
      </div>
    </div>
  );
}
