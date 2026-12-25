
export interface MetSearchResponse {
  total: number;
  objectIDs: number[] | null;
}

export interface MetArtworkResponse {
  objectID: number;

  isHighlight?: boolean | null;
  isPublicDomain?: boolean | null;

  primaryImage?: string | null;
  primaryImageSmall?: string | null;
  additionalImages?: string[] | null;

  department?: string | null;
  title?: string | null;
  culture?: string | null;
  period?: string | null;

  artistDisplayName?: string | null;
  artistDisplayBio?: string | null;
  artistNationality?: string | null;

  objectDate?: string | null;
  medium?: string | null;
  dimensions?: string | null;
  classification?: string | null;

  creditLine?: string | null;
  rightsAndReproduction?: string | null;
  objectURL?: string | null;
}

export interface MetDepartment {
  departmentId: number;
  displayName: string;
}

export interface MetDepartmentsResponse {
  departments: MetDepartment[];
}

export interface MetSearchOptions {
  q: string;
  limit?: number;
  offset?: number;

  hasImages?: boolean;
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

export interface MetSearchParams {
  q: string;
  offset?: number;
  limit?: number;

  isHighlight?: boolean;
  title?: boolean;
  tags?: boolean;
  departmentId?: number;
  isOnView?: boolean;
  artistOrCulture?: boolean;
  medium?: string;
  hasImages?: boolean;
  geoLocation?: string;
  dateBegin?: number;
  dateEnd?: number;
}
