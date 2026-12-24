export interface ArtworkSummary {
  id: string;
  title: string;
  artistName: string;
  date: string;
  imageUrl?: string;
  imageAlt: string;
  museum?: string;
  classification?: string;
  isPublicDomain?: boolean;
}