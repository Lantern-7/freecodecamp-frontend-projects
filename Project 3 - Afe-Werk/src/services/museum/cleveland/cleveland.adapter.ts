import type { MuseumArtist, MuseumArtwork } from "../types";
import type {
  ClevelandArtworkResponse,
  ClevelandCreatorResponse,
} from "./cleveland.types";

const CLEVELAND_MUSEUM_NAME = "The Cleveland Museum of Art";

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripHtmlTags(text: string): string {
  return text.replace(/<[^>]*>/g, "");
}

function normalizeText(value?: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = decodeHtmlEntities(stripHtmlTags(value)).trim();
  return trimmed ? trimmed : undefined;
}

function normalizeUrl(value?: unknown): string | undefined {
  const text = normalizeText(value);
  if (!text) return undefined;

  try {
    const parsed = new URL(text);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return undefined;
    }
    return parsed.toString();
  } catch {
    return undefined;
  }
}

function normalizeCulture(culture?: string | string[] | null): string | undefined {
  if (Array.isArray(culture)) {
    const joined = culture
      .map((item) => normalizeText(item))
      .filter((item): item is string => Boolean(item))
      .join(", ");
    return joined || undefined;
  }

  return normalizeText(culture);
}

function formatLifespan(
  birth?: string | null,
  death?: string | null,
): string | undefined {
  const b = normalizeText(birth);
  const d = normalizeText(death);
  if (b && d) return `${b}–${d}`;
  if (b) return `b. ${b}`;
  if (d) return `d. ${d}`;
  return undefined;
}

export function normalizeClevelandArtwork(
  artwork: ClevelandArtworkResponse,
): MuseumArtwork {
  const originalId = String(artwork.id);
  const creatorsList = Array.isArray(artwork.creators) ? artwork.creators : [];
  const primaryCreator = creatorsList[0];

  const webImage = normalizeUrl(artwork.images?.web?.url);
  const printImage = normalizeUrl(artwork.images?.print?.url);
  const fullImage = normalizeUrl(artwork.images?.full?.url);

  const imageUrl = printImage ?? webImage ?? fullImage;
  const thumbnailUrl = webImage ?? printImage ?? fullImage;

  const description =
    normalizeText(artwork.wall_description) ??
    normalizeText(artwork.description);

  return {
    id: `cma:${originalId}`,
    source: {
      provider: "cleveland",
      museumName: CLEVELAND_MUSEUM_NAME,
      originalId,
      artworkUrl:
        normalizeUrl(artwork.url) ??
        `https://www.clevelandart.org/art/${originalId}`,
    },
    title: normalizeText(artwork.title) ?? "Untitled",
    artistName: normalizeText(primaryCreator?.name) ?? "Unknown artist",
    artistBio: normalizeText(primaryCreator?.description),
    artistNationality: normalizeText(primaryCreator?.nationality),
    date: normalizeText(artwork.creation_date) ?? "Unknown date",
    period: normalizeText(artwork.collection),
    culture: normalizeCulture(artwork.culture),
    department: normalizeText(artwork.department),
    imageUrl,
    thumbnailUrl,
    additionalImages: [],
    medium: normalizeText(artwork.technique ?? artwork.medium),
    dimensions:
      normalizeText(artwork.measurements) ?? normalizeText(artwork.dimensions),
    classification: normalizeText(artwork.type),
    description,
    isPublicDomain: artwork.share_license_status === "CC0",
    isHighlight: Boolean(description),
    creditLine: normalizeText(artwork.creditline),
  };
}

export function normalizeClevelandCreator(
  creator: ClevelandCreatorResponse,
): MuseumArtist {
  const originalId = String(creator.id);

  return {
    id: originalId,
    originalId,
    name: normalizeText(creator.name) ?? "Unknown artist",
    nationality: normalizeText(creator.nationality),
    lifespan: formatLifespan(creator.birth_year, creator.death_year),
    description: normalizeText(creator.description),
    biography: normalizeText(creator.biography),
    artworkCount: Array.isArray(creator.artworks)
      ? creator.artworks.length
      : undefined,
  };
}
