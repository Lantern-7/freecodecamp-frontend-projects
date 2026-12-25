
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
