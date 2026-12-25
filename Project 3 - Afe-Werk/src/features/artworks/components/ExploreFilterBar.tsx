import { RotateCcw } from "lucide-react";

import type { MuseumDepartment } from "../../../services/museum";
import {
  DEFAULT_EXPLORE_QUERY,
  EXPLORE_SORT_OPTIONS,
  type ExploreQueryState,
  type ExploreSortOption,
} from "../types";

interface ExploreFilterBarProps {
  state: ExploreQueryState;
  departments: MuseumDepartment[];
  isLoadingDepartments: boolean;
  onUpdate: (updates: Partial<ExploreQueryState>) => void;
  onReset: () => void;
}

export function ExploreFilterBar({
  state,
  departments,
  isLoadingDepartments,
  onUpdate,
  onReset,
}: ExploreFilterBarProps) {
  const hasActiveFilters =
    state.q !== DEFAULT_EXPLORE_QUERY ||
    state.departmentId !== undefined ||
    state.isHighlight ||
    !state.onlyWithImages ||
    state.sort !== "relevance";

  return (
    <div className="flex flex-col gap-4 border-y border-border py-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-end">
        {/* Department Filter */}
        <div className="min-w-[210px]">
          <label
            htmlFor="explore-department"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-muted"
          >
            Department
          </label>

          <select
            id="explore-department"
            value={state.departmentId ?? ""}
            disabled={isLoadingDepartments}
            onChange={(event) => {
              const value = event.target.value;
              onUpdate({
                departmentId: value ? Number(value) : undefined,
              });
            }}
            className="w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-accent focus:outline-none disabled:opacity-60"
          >
            <option value="">All departments</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Selector */}
        <div className="min-w-[180px]">
          <label
            htmlFor="explore-sort"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-muted"
          >
            Sort by
          </label>

          <select
            id="explore-sort"
            value={state.sort}
            onChange={(event) =>
              onUpdate({
                sort: event.target.value as ExploreSortOption,
              })
            }
            className="w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-accent focus:outline-none"
          >
            {EXPLORE_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap items-center gap-5 pb-1 sm:col-span-2 lg:col-span-1">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-foreground">
            <input
              type="checkbox"
              checked={state.isHighlight}
              onChange={(event) =>
                onUpdate({ isHighlight: event.target.checked })
              }
              className="h-4 w-4 accent-[#b89b62]"
            />
            <span>Museum highlights</span>
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-foreground">
            <input
              type="checkbox"
              checked={state.onlyWithImages}
              onChange={(event) =>
                onUpdate({ onlyWithImages: event.target.checked })
              }
              className="h-4 w-4 accent-[#b89b62]"
            />
            <span>With images only</span>
          </label>
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-sm border border-border px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:border-accent hover:text-foreground lg:self-end"
        >
          <RotateCcw size={14} aria-hidden="true" />
          Reset filters
        </button>
      )}
    </div>
  );
}