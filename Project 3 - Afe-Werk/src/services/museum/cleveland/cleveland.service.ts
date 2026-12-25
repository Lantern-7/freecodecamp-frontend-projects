import type {
  MuseumArtist,
  MuseumArtistSearchResult,
  MuseumArtwork,
  MuseumDepartment,
  MuseumSearchParams,
  MuseumSearchResult,
  MuseumService,
} from "../index";
import {
  normalizeClevelandArtwork,
  normalizeClevelandCreator,
} from "./cleveland.adapter";
import { clevelandApiClient } from "./cleveland.client";

// Official Cleveland Museum of Art curatorial departments
const CLEVELAND_DEPARTMENTS: MuseumDepartment[] = [
  { id: 1, name: "African Art" },
  { id: 2, name: "American Painting and Sculpture" },
  { id: 3, name: "Chinese Art" },
  { id: 4, name: "Contemporary Art" },
  { id: 5, name: "Decorative Art and Design" },
  { id: 6, name: "Drawings" },
  { id: 7, name: "Egyptian and Ancient Near Eastern Art" },
  { id: 8, name: "European Painting and Sculpture" },
  { id: 9, name: "Greek and Roman Art" },
  { id: 10, name: "Indian and Southeast Asian Art" },
  { id: 11, name: "Islamic Art" },
  { id: 12, name: "Japanese Art" },
  { id: 13, name: "Medieval Art" },
  { id: 14, name: "Modern European Painting and Sculpture" },
  { id: 15, name: "Photography" },
  { id: 16, name: "Prints" },
];

export const clevelandMuseumService: MuseumService & {
  searchArtists(
    params: { name?: string; limit?: number; skip?: number },
    signal?: AbortSignal,
  ): Promise<MuseumArtistSearchResult>;
  getArtist(originalId: string, signal?: AbortSignal): Promise<MuseumArtist>;
  getArtworksByArtist(
    artistName: string,
    limit?: number,
    signal?: AbortSignal,
  ): Promise<MuseumArtwork[]>;
} = {
  async searchArtworks(
    params: MuseumSearchParams,
    signal?: AbortSignal,
  ): Promise<MuseumSearchResult> {
    const department =
      params.departmentId !== undefined
        ? CLEVELAND_DEPARTMENTS.find((d) => d.id === params.departmentId)?.name
        : undefined;

    const response = await clevelandApiClient.searchArtworks(
      {
        q: params.q.trim() || undefined,
        department,
        has_image: params.onlyWithImages || params.hasImages ? 1 : undefined,
        skip: params.offset ?? 0,
        limit: params.limit ?? 12,
      },
      { signal },
    );

    return {
      total: response.info.total,
      artworks: response.data.map(normalizeClevelandArtwork),
      failedObjectIds: [],
    };
  },

  async getArtwork(
    originalId: string,
    signal?: AbortSignal,
  ): Promise<MuseumArtwork> {
    const id = Number(originalId);
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new RangeError("A valid Cleveland artwork ID is required.");
    }

    const response = await clevelandApiClient.getArtwork(id, { signal });
    return normalizeClevelandArtwork(response.data);
  },

  async getDepartments(): Promise<MuseumDepartment[]> {
    return CLEVELAND_DEPARTMENTS;
  },

  async searchArtists(
    params: { name?: string; limit?: number; skip?: number },
    signal?: AbortSignal,
  ): Promise<MuseumArtistSearchResult> {
    const response = await clevelandApiClient.searchCreators(
      {
        name: params.name?.trim() || undefined,
        limit: params.limit ?? 18,
        skip: params.skip ?? 0,
      },
      { signal },
    );

    return {
      total: response.info.total,
      artists: response.data.map(normalizeClevelandCreator),
    };
  },

  async getArtist(
    originalId: string,
    signal?: AbortSignal,
  ): Promise<MuseumArtist> {
    const id = Number(originalId);
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new RangeError("A valid Cleveland artist ID is required.");
    }

    const response = await clevelandApiClient.getCreator(id, { signal });
    return normalizeClevelandCreator(response.data);
  },

  async getArtworksByArtist(
    artistName: string,
    limit = 6,
    signal?: AbortSignal,
  ): Promise<MuseumArtwork[]> {
    const response = await clevelandApiClient.searchArtworks(
      {
        artists: artistName,
        has_image: 1,
        limit,
      },
      { signal },
    );

    return response.data.map(normalizeClevelandArtwork);
  },
};