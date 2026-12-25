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

  artists: () => [...museumQueryKeys.all, "artists"] as const,

  artistSearches: () => [...museumQueryKeys.artists(), "search"] as const,

  artistSearch: (name: string, skip = 0, limit = 18) =>
    [...museumQueryKeys.artistSearches(), { name, skip, limit }] as const,

  artistDetails: () => [...museumQueryKeys.artists(), "detail"] as const,

  artistDetail: (originalId: string) =>
    [...museumQueryKeys.artistDetails(), originalId] as const,

  artistArtworks: (artistName: string) =>
    [...museumQueryKeys.artists(), "artworks", artistName] as const,
};
