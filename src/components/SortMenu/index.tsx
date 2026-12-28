import { useEffect, useRef, useState } from "react";
import type { SortOrder } from "../../hooks/useProductFilters";
import { sortList } from "../../utils";

interface SortMenuProps {
  sortBy: string;
  order: SortOrder;
  onChange: (sortBy: string, order: SortOrder) => void;
}

const SortMenu = ({ sortBy, order, onChange }: SortMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const isSelected = (item: (typeof sortList)[number]) =>
    item.value === sortBy && item.type === order;
  const selected = sortList.find(isSelected);

  // Listen on the whole page only while the menu is open.
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} className="relative text-left">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        className="group inline-flex items-center text-sm font-medium whitespace-nowrap text-gray-900"
      >
        {/* The label is dropped on phones, where the heading needs the space. */}
        <span className="mr-1 hidden text-gray-500 sm:inline">Sort by</span>
        {selected?.label ?? "Sort"}
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
          className={`-mr-1 ml-1 size-5 shrink-0 text-gray-400 transition-transform group-hover:text-gray-500 ${isOpen ? "rotate-180" : ""}`}
        >
          <path
            d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
            clipRule="evenodd"
            fillRule="evenodd"
          />
        </svg>
      </button>
      {isOpen && (
        <ul className="absolute end-0 top-full z-20 mt-2 w-52 rounded-md bg-white py-1 shadow-2xl ring-1 ring-black/5">
          {sortList.map((item) => {
            const isActive = isSelected(item);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    onChange(item.value, item.type);
                    setIsOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm ${
                    isActive
                      ? "bg-indigo-50 font-semibold text-indigo-700"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.label}
                  {isActive && <span aria-hidden="true">✓</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default SortMenu;
