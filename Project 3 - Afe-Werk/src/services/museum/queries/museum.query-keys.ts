
import type { MuseumSearchParams } from "../types";

/**
 * Centralized query keys for museum data.
 *
 * Keeping keys in one place prevents inconsistent cache
 * identification across the application.
 */
export const museumQueryKeys = {
  all: ["museum"] as const,

  artworks: () => [...museumQueryKeys.all, "artworks"] as const,

  artworkSearches: () =>
    [...museumQueryKeys.artworks(), "search"] as const,

  artworkSearch: (params: MuseumSearchParams) =>
    [...museumQueryKeys.artworkSearches(), params] as const,

  artworkDetails: () =>
    [...museumQueryKeys.artworks(), "detail"] as const,

  artworkDetail: (originalId: string) =>
    [...museumQueryKeys.artworkDetails(), originalId] as const,

  departments: () =>
    [...museumQueryKeys.all, "departments"] as const,
};
