import { useEffect, useRef } from "react";

const HEADER_CLASS =
  "px-4 py-2 text-xs font-semibold uppercase text-stone-500 dark:text-stone-400 bg-stone-50 dark:bg-stone-800/50";

export function MobileDayHeader({
  heading,
  selectionMode,
  allSelected,
  someSelected,
  onToggleSelectDay,
}: {
  heading: string;
  selectionMode: boolean;
  allSelected: boolean;
  someSelected: boolean;
  onToggleSelectDay: () => void;
}) {
  const checkboxRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = someSelected && !allSelected;
    }
  }, [someSelected, allSelected, selectionMode]);

  if (!selectionMode) {
    return <div className={HEADER_CLASS}>{heading}</div>;
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onToggleSelectDay}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggleSelectDay();
        }
      }}
      className={`${HEADER_CLASS} flex items-center gap-3 cursor-pointer hover:bg-stone-100 dark:hover:bg-stone-800`}
    >
      <input
        ref={checkboxRef}
        type="checkbox"
        checked={allSelected}
        onChange={onToggleSelectDay}
        onClick={(e) => e.stopPropagation()}
        aria-label={`Select all transactions on ${heading}`}
        className="rounded accent-indigo-600"
      />
      <span>{heading}</span>
    </div>
  );
}
