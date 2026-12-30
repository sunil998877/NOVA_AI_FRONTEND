import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function SegmentedPagination({
  currentPage = 1,
  totalPages = 2,
  onPageChange,
  onNext,
  onPrev,
  hasNext,
  hasPrev,
  className = "",
}) {
  const effectiveTotalPages = Math.max(2, totalPages || 2);
  const effectiveHasPrev = hasPrev !== undefined ? hasPrev : currentPage > 1;
  const effectiveHasNext = hasNext !== undefined ? hasNext : currentPage < effectiveTotalPages;
  const handlePrev = onPrev || (() => onPageChange?.(Math.max(1, currentPage - 1)));
  const handleNext = onNext || (() => onPageChange?.(Math.min(effectiveTotalPages, currentPage + 1)));

  const getPageNumbers = () => {
    const total = effectiveTotalPages;
    const current = Math.max(1, Math.min(currentPage || 1, total));

    if (total <= 5) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    if (current <= 2) {
      return [1, 2, 3, "...", total];
    }

    if (current >= total - 1) {
      return [1, "...", total - 2, total - 1, total];
    }

    return [1, "...", current - 1, current, current + 1, "...", total];
  };

  const pages = getPageNumbers();

  return (
    <nav
      aria-label="Pagination"
      className={`flex items-center justify-center py-0.5 ${className}`}
    >
      <div className="inline-flex items-stretch overflow-hidden rounded-xl border border-border dark:border-orange-500/50 divide-x divide-border dark:divide-orange-500/40 shadow-sm select-none bg-card">
        <button
          type="button"
          onClick={handlePrev}
          disabled={!effectiveHasPrev}
          className="flex items-center justify-center gap-1 bg-card hover:bg-accent/40 dark:hover:bg-orange-950/30 active:bg-accent text-foreground dark:text-orange-400 px-3.5 h-[38px] text-sm font-bold transition-colors disabled:text-muted-foreground/60 dark:disabled:text-orange-400/30 disabled:hover:bg-transparent disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="size-4 stroke-[2.5]" />
          <span>Prev</span>
        </button>

        {pages.map((item, index) => {
          if (item === "...") {
            return (
              <span
                key={`ellipsis-${index}`}
                className="flex items-center justify-center bg-card text-muted-foreground px-3.5 h-[38px] text-sm font-normal cursor-default select-none"
              >
                …
              </span>
            );
          }

          const isCurrent = item === currentPage;

          return (
            <button
              key={`page-${item}`}
              type="button"
              onClick={() => onPageChange?.(item)}
              aria-current={isCurrent ? "page" : undefined}
              className={`flex items-center justify-center h-[38px] text-sm font-bold transition-colors min-w-[42px] px-3.5 ${
                isCurrent
                  ? "bg-primary text-primary-foreground shadow-inner shadow-primary/10"
                  : "bg-card hover:bg-accent/40 dark:hover:bg-orange-950/30 active:bg-accent text-foreground dark:text-orange-400 cursor-pointer"
              }`}
            >
              {typeof item === "number" ? item.toLocaleString() : item}
            </button>
          );
        })}

        <button
          type="button"
          onClick={handleNext}
          disabled={!effectiveHasNext}
          className="flex items-center justify-center gap-1 bg-card hover:bg-accent/40 dark:hover:bg-orange-950/30 active:bg-accent text-foreground dark:text-orange-400 px-3.5 h-[38px] text-sm font-bold transition-colors disabled:text-muted-foreground/60 dark:disabled:text-orange-400/30 disabled:hover:bg-transparent disabled:cursor-not-allowed cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="size-4 stroke-[2.5]" />
        </button>
      </div>
    </nav>
  );
}

export default SegmentedPagination;
