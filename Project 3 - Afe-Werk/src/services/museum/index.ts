import type {
  MuseumArtwork,
  MuseumDepartment,
  MuseumSearchParams,
  MuseumSearchResult,
} from "./types";

// Re-export shared museum types for other modules.
export type {
  MuseumArtist,
  MuseumArtistSearchResult,
  MuseumArtwork,
  MuseumDepartment,
  MuseumSearchParams,
  MuseumSearchResult,
  MuseumSource,
} from "./types";

/**
 * Common contract that every museum provider must implement.
 */
export interface MuseumService {
  searchArtworks(
    params: MuseumSearchParams,
    signal?: AbortSignal,
  ): Promise<MuseumSearchResult>;

  getArtwork(
    originalId: string,
    signal?: AbortSignal,
  ): Promise<MuseumArtwork>;

  getDepartments(
    signal?: AbortSignal,
  ): Promise<MuseumDepartment[]>;
}