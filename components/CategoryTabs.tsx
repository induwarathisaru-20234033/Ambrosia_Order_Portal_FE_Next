import { CATEGORY_OPTIONS } from "@/lib/constants";
import { MenuCategory } from "@/lib/types";

interface CategoryTabsProps {
  activeCategory: MenuCategory;
  onChange: (category: MenuCategory) => void;
}

export default function CategoryTabs({
  activeCategory,
  onChange,
}: CategoryTabsProps) {
  return (
    <div className="mb-5 grid grid-cols-2 gap-2 rounded-[22px] bg-white/12 p-1.5 backdrop-blur-sm">
      {CATEGORY_OPTIONS.map((category) => {
        const isActive = category.value === activeCategory;
        return (
          <button
            key={category.value}
            type="button"
            onClick={() => onChange(category.value)}
            className={`rounded-[18px] px-4 py-3 text-sm font-semibold transition ${
              isActive
                ? "bg-[#b3895f] text-white shadow"
                : "bg-white/72 text-[#5f5144]"
            }`}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
