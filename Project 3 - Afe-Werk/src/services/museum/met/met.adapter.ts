
import type { MuseumArtwork } from "../types";
import type { MetArtworkResponse } from "./met.types";

const MET_MUSEUM_NAME = "The Metropolitan Museum of Art";

/**
 * Normalizes optional text values.
 */
function normalizeText(
  value?: string | null,
): string | undefined {
  const normalized = value?.trim();

  return normalized || undefined;
}

/**
 * Validates and normalizes HTTP/HTTPS URLs.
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

    if (
      url.protocol !== "https:" &&
      url.protocol !== "http:"
    ) {
      return undefined;
    }

    return url.toString();
  } catch {
    return undefined;
  }
}

/**
 * Converts one Met API artwork response into
 * the shared AFE-WERK MuseumArtwork model.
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

  // Inspect the original API image fields during development.
  console.debug("MET RAW IMAGE DATA:", {
    objectID: artwork.objectID,
    title: artwork.title,
    primaryImage: artwork.primaryImage,
    primaryImageSmall: artwork.primaryImageSmall,
    additionalImages: artwork.additionalImages,
  });

  const primaryImage = normalizeUrl(artwork.primaryImage);
  const thumbnailImage = normalizeUrl(
    artwork.primaryImageSmall,
  );

  // Normalize additional image URLs and remove duplicates.
  const normalizedAdditionalImages = [
    ...new Set(
      (artwork.additionalImages ?? [])
        .map(normalizeUrl)
        .filter((image): image is string => Boolean(image)),
    ),
  ];

  // Prefer the primary image, then thumbnail, then additional image.
  const imageUrl =
    primaryImage ??
    thumbnailImage ??
    normalizedAdditionalImages[0];

  const normalizedThumbnailUrl =
    thumbnailImage ??
    primaryImage ??
    normalizedAdditionalImages[0];

  // Do not repeat the primary or thumbnail image.
  const additionalImages = normalizedAdditionalImages.filter(
    (image) =>
      image !== primaryImage &&
      image !== thumbnailImage,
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
      normalizeText(artwork.artistDisplayName) ??
      "Unknown artist",

    artistBio: normalizeText(artwork.artistDisplayBio),
    artistNationality: normalizeText(
      artwork.artistNationality,
    ),

    date: normalizeText(artwork.objectDate) ?? "Unknown date",
    period: normalizeText(artwork.period),
    culture: normalizeText(artwork.culture),
    department: normalizeText(artwork.department),

    imageUrl,
    thumbnailUrl: normalizedThumbnailUrl,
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
