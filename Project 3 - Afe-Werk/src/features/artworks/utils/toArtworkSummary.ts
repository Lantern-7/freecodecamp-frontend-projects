import type { MuseumArtwork } from "../../../services/museum";
import type { ArtworkSummary } from "../../../types/artwork";

export function toArtworkSummary(artwork: MuseumArtwork): ArtworkSummary {
  return {
    id: artwork.source.originalId,
    title: artwork.title,
    artistName: artwork.artistName,
    date: artwork.date,
    imageUrl: artwork.thumbnailUrl ?? artwork.imageUrl,
    imageAlt: `${artwork.title} by ${artwork.artistName}`,
    museum: artwork.source.museumName,
    classification: artwork.classification,
    isPublicDomain: artwork.isPublicDomain,
  };
}