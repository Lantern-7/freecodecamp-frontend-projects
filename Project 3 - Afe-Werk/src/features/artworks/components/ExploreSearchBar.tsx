import { useEffect, useState, type FormEvent } from "react";
import { Search, X } from "lucide-react";

import { useDebouncedValue } from "../../../hooks/useDebouncedValue";
import { DEFAULT_EXPLORE_QUERY } from "../types";

const QUICK_SEARCH_TOPICS = [
  "Painting",
  "Portrait",
  "Landscape",
  "Sculpture",
  "Sunflowers",
];

interface ExploreSearchBarProps {
  query: string;
  onQueryChange: (nextQuery: string) => void;
}

export function ExploreSearchBar({
  query,
  onQueryChange,
}: ExploreSearchBarProps) {
  const [inputValue, setInputValue] = useState(query);
  const debouncedValue = useDebouncedValue(inputValue, 400);

  // Keep local input in sync when URL query changes externally (e.g., reset or back/forward)
  useEffect(() => {
    setInputValue(query);
  }, [query]);

  // Trigger URL/search update only after inputValue has settled into a non-empty debouncedValue
  useEffect(() => {
    if (debouncedValue !== inputValue) {
      return;
    }

    const trimmed = debouncedValue.trim();
    if (trimmed.length === 0) {
      return;
    }

    if (trimmed !== query) {
      onQueryChange(trimmed);
    }
  }, [debouncedValue, inputValue, query, onQueryChange]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = inputValue.trim();
    const target = trimmed.length > 0 ? trimmed : DEFAULT_EXPLORE_QUERY;
    setInputValue(target);
    onQueryChange(target);
  }

  function handleClear() {
    setInputValue(DEFAULT_EXPLORE_QUERY);
    onQueryChange(DEFAULT_EXPLORE_QUERY);
  }

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search museum artworks"
        className="relative flex items-center"
      >
        <Search
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 text-muted"
        />

        <label htmlFor="explore-search-input" className="sr-only">
          Search artworks by title, artist, or subject
        </label>

        <input
          id="explore-search-input"
          type="search"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder="Search artworks, artists, or subjects (e.g. Monet, landscape)..."
          className="w-full rounded-sm border border-border bg-surface py-3.5 pl-11 pr-24 text-sm text-foreground placeholder:text-muted transition-colors focus:border-accent focus:outline-none"
        />

        {inputValue !== DEFAULT_EXPLORE_QUERY && inputValue.trim() !== "" && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Reset search to default"
            className="absolute right-24 rounded-sm p-1.5 text-muted transition-colors hover:text-foreground"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}

        <button
          type="submit"
          className="absolute right-2 rounded-sm bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-wider text-background transition-colors hover:bg-[#c9ad78]"
        >
          Search
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs uppercase tracking-[0.15em] text-muted">
          Suggested:
        </span>

        {QUICK_SEARCH_TOPICS.map((topic) => {
          const isCurrent =
            query.toLowerCase() === topic.toLowerCase();

          return (
            <button
              key={topic}
              type="button"
              onClick={() => {
                setInputValue(topic);
                onQueryChange(topic);
              }}
              className={`rounded-sm border px-3 py-1 text-xs transition-colors ${
                isCurrent
                  ? "border-accent bg-accent/15 text-accent"
                  : "border-border bg-surface text-muted hover:border-accent/60 hover:text-foreground"
              }`}
            >
              {topic}
            </button>
          );
        })}
      </div>
    </div>
  );
}