
import type { MuseumArtwork } from "../types";
import type { MetArtworkResponse } from "./met.types";

const MET_MUSEUM_NAME = "The Metropolitan Museum of Art";

/**
 * Normalizes optional text values.
 * Handles undefined, null, empty strings and whitespace.
 */
function normalizeText(
  value?: string | null,
): string | undefined {
  const normalized = value?.trim();

  return normalized ? normalized : undefined;
}

/**
 * Normalizes and validates HTTP/HTTPS URLs.
 */
function normalizeUrl(
  value?: string | null,
): string | undefined {
  const normalized = normalizeText(value);

  if (!normalized) {
    return undefined;
  }

  try {
    const url = new URL(normalized);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return undefined;
    }

    return url.toString();
  } catch {
    return undefined;
  }
}

/**
 * Converts one Met API artwork response into the
 * shared AFE-WERK MuseumArtwork model.
 */
export function normalizeMetArtwork(
  artwork: MetArtworkResponse,
): MuseumArtwork {
  if (
    !Number.isSafeInteger(artwork.objectID) ||
    artwork.objectID <= 0
  ) {
    throw new TypeError(
      "Cannot normalize a Met artwork without a valid object ID.",
    );
  }

  const originalId = String(artwork.objectID);

  const primaryImage = normalizeUrl(artwork.primaryImage);
  const thumbnailImage = normalizeUrl(artwork.primaryImageSmall);

  const additionalImages = [
    ...new Set(
      (artwork.additionalImages ?? [])
        .map(normalizeUrl)
        .filter((image): image is string => Boolean(image)),
    ),
  ].filter(
    (image) =>
      image !== primaryImage && image !== thumbnailImage,
  );

  return {
    id: `met:${originalId}`,

    source: {
      provider: "met",
      museumName: MET_MUSEUM_NAME,
      originalId,
      artworkUrl: normalizeUrl(artwork.objectURL) ?? "",
    },

    title: normalizeText(artwork.title) ?? "Untitled",

    artistName:
      normalizeText(artwork.artistDisplayName) ?? "Unknown artist",

    artistBio: normalizeText(artwork.artistDisplayBio),
    artistNationality: normalizeText(artwork.artistNationality),

    date: normalizeText(artwork.objectDate) ?? "Unknown date",
    period: normalizeText(artwork.period),
    culture: normalizeText(artwork.culture),
    department: normalizeText(artwork.department),

    imageUrl: primaryImage,
    thumbnailUrl: thumbnailImage ?? primaryImage,
    additionalImages,

    medium: normalizeText(artwork.medium),
    dimensions: normalizeText(artwork.dimensions),
    classification: normalizeText(artwork.classification),

    isPublicDomain: artwork.isPublicDomain === true,
    isHighlight: artwork.isHighlight === true,

    creditLine: normalizeText(artwork.creditLine),

    rightsAndReproduction: normalizeText(
      artwork.rightsAndReproduction,
    ),
  };
}

/**
 * Converts multiple Met API artwork responses.
 */
export function normalizeMetArtworks(
  artworks: MetArtworkResponse[],
): MuseumArtwork[] {
  return artworks.map(normalizeMetArtwork);
}
