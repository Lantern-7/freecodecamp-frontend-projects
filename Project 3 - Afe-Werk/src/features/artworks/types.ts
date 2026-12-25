export type ExploreSortOption =
  | "relevance"
  | "title-asc"
  | "artist-asc"
  | "date-asc";

export interface ExploreQueryState {
  q: string;
  departmentId?: number;
  isHighlight: boolean;
  onlyWithImages: boolean;
  sort: ExploreSortOption;
  page: number;
}

export const DEFAULT_EXPLORE_QUERY = "painting";
export const EXPLORE_PAGE_SIZE = 12;

export const EXPLORE_SORT_OPTIONS: {
  value: ExploreSortOption;
  label: string;
}[] = [
  { value: "relevance", label: "Relevance" },
  { value: "title-asc", label: "Title (A–Z)" },
  { value: "artist-asc", label: "Artist (A–Z)" },
  { value: "date-asc", label: "Date (Earliest)" },
];