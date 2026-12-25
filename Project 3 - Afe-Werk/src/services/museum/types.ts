export interface MuseumSource {
  provider: string;
  museumName: string;
  originalId: string;
  artworkUrl: string;
}

export interface MuseumArtwork {
  id: string;
  source: MuseumSource;

  title: string;
  artistName: string;
  artistBio?: string;
  artistNationality?: string;

  date: string;
  period?: string;
  culture?: string;
  department?: string;

  imageUrl?: string;
  thumbnailUrl?: string;
  additionalImages: string[];

  medium?: string;
  dimensions?: string;
  classification?: string;
  description?: string;

  isPublicDomain: boolean;
  isHighlight: boolean;

  creditLine?: string;
  rightsAndReproduction?: string;
}

export interface MuseumDepartment {
  id: number;
  name: string;
}

export interface MuseumSearchResult {
  total: number;
  artworks: MuseumArtwork[];
  failedObjectIds: number[];
}

/*
 * Provider-independent search parameters.
 *
 * Museum services can translate these options into
 * the query parameters supported by their respective APIs.
 */
export interface MuseumSearchParams {
  q: string;
  limit?: number;
  offset?: number;

  hasImages?: boolean;
  onlyWithImages?: boolean;
  isHighlight?: boolean;

  title?: boolean;
  tags?: boolean;
  artistOrCulture?: boolean;
  isOnView?: boolean;

  departmentId?: number;
  medium?: string;
  geoLocation?: string;

  dateBegin?: number;
  dateEnd?: number;
}

export interface MuseumArtist {
  id: string;
  originalId: string;
  name: string;
  nationality?: string;
  lifespan?: string;
  description?: string;
  biography?: string;
  artworkCount?: number;
}

export interface MuseumArtistSearchResult {
  total: number;
  artists: MuseumArtist[];
}