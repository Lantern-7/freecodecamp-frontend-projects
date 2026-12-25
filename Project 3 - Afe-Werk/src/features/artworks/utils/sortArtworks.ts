import type { MuseumArtwork } from "../../../services/museum";
import type { ExploreSortOption } from "../types";

function extractSortableYear(dateText: string): number {
  const match = dateText.match(/\d{3,4}/);
  if (!match) {
    return Number.MAX_SAFE_INTEGER;
  }

  return Number(match[0]);
}

export function sortArtworks(
  artworks: MuseumArtwork[],
  sortBy: ExploreSortOption,
): MuseumArtwork[] {
  if (sortBy === "relevance") {
    return artworks;
  }

  const copy = [...artworks];

  switch (sortBy) {
    case "title-asc":
      return copy.sort((a, b) => a.title.localeCompare(b.title));

    case "artist-asc":
      return copy.sort((a, b) =>
        a.artistName.localeCompare(b.artistName),
      );

    case "date-asc":
      return copy.sort(
        (a, b) =>
          extractSortableYear(a.date) - extractSortableYear(b.date),
      );

    default:
      return copy;
  }
}