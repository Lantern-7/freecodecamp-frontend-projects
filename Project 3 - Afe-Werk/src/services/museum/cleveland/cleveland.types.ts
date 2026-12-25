export interface ClevelandCreatorResponse {
  id: number;
  name?: string | null;
  nationality?: string | null;
  description?: string | null;
  biography?: string | null;
  birth_year?: string | null;
  death_year?: string | null;
  artworks?: {
    id: number;
    title?: string | null;
    tombstone?: string | null;
    url?: string | null;
  }[] | null;
}

export interface ClevelandImageVariant {
  url?: string | null;
  width?: string | number | null;
  height?: string | number | null;
}

export interface ClevelandArtworkResponse {
  id: number;
  title?: string | null;
  creation_date?: string | null;
  technique?: string | null;
  medium?: string | null;
  measurements?: string | null;
  dimensions?: string | Record<string, unknown> | null;
  department?: string | null;
  collection?: string | null;
  type?: string | null;
  culture?: string | string[] | null;
  creditline?: string | null;
  wall_description?: string | null;
  description?: string | null;
  url?: string | null;
  share_license_status?: string | null;
  creators?: ClevelandCreatorResponse[] | string | null;
  images?: {
    web?: ClevelandImageVariant | null;
    print?: ClevelandImageVariant | null;
    full?: ClevelandImageVariant | null;
  } | null;
}

export interface ClevelandSearchInfo {
  total: number;
  parameters?: Record<string, unknown>;
}

export interface ClevelandArtworksResponse {
  info: ClevelandSearchInfo;
  data: ClevelandArtworkResponse[];
}

export interface ClevelandSingleArtworkResponse {
  data: ClevelandArtworkResponse;
}

export interface ClevelandCreatorsResponse {
  info: ClevelandSearchInfo;
  data: ClevelandCreatorResponse[];
}

export interface ClevelandSingleCreatorResponse {
  data: ClevelandCreatorResponse;
}