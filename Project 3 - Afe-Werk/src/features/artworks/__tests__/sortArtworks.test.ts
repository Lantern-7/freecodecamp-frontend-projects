import { describe, expect, it } from "vitest";

import type { MuseumArtwork } from "../../../services/museum";
import { sortArtworks } from "../utils/sortArtworks";
import { toArtworkSummary } from "../utils/toArtworkSummary";

function makeArtwork(overrides: Partial<MuseumArtwork> = {}): MuseumArtwork {
  return {
    id: "met:1",
    source: {
      provider: "met",
      museumName: "The Metropolitan Museum of Art",
      originalId: "1",
      artworkUrl: "https://www.metmuseum.org/art/collection/search/1",
    },
    title: "Untitled",
    artistName: "Unknown artist",
    date: "1900",
    additionalImages: [],
    isPublicDomain: true,
    isHighlight: false,
    ...overrides,
  };
}

describe("sortArtworks", () => {
  const items: MuseumArtwork[] = [
    makeArtwork({
      id: "met:1",
      title: "Water Lilies",
      artistName: "Claude Monet",
      date: "1916",
    }),
    makeArtwork({
      id: "met:2",
      title: "Autumn Rhythm",
      artistName: "Jackson Pollock",
      date: "1950",
    }),
    makeArtwork({
      id: "met:3",
      title: "Irises",
      artistName: "Vincent van Gogh",
      date: "c. 1889",
    }),
  ];

  it("preserves original order for relevance", () => {
    const result = sortArtworks(items, "relevance");
    expect(result.map((a) => a.id)).toEqual(["met:1", "met:2", "met:3"]);
  });

  it("sorts alphabetically by title", () => {
    const result = sortArtworks(items, "title-asc");
    expect(result.map((a) => a.title)).toEqual([
      "Autumn Rhythm",
      "Irises",
      "Water Lilies",
    ]);
  });

  it("sorts alphabetically by artist name", () => {
    const result = sortArtworks(items, "artist-asc");
    expect(result.map((a) => a.artistName)).toEqual([
      "Claude Monet",
      "Jackson Pollock",
      "Vincent van Gogh",
    ]);
  });

  it("sorts chronologically by extracted year and places unknown dates last", () => {
    const withUnknown = [
      ...items,
      makeArtwork({ id: "met:4", title: "Mystery", date: "Unknown date" }),
    ];

    const result = sortArtworks(withUnknown, "date-asc");
    expect(result.map((a) => a.id)).toEqual([
      "met:3",
      "met:1",
      "met:2",
      "met:4",
    ]);
  });
});

describe("toArtworkSummary", () => {
  it("maps MuseumArtwork to ArtworkSummary preferring thumbnailUrl", () => {
    const artwork = makeArtwork({
      source: {
        provider: "met",
        museumName: "The Metropolitan Museum of Art",
        originalId: "436524",
        artworkUrl: "https://www.metmuseum.org/art/collection/search/436524",
      },
      title: "Sunflowers",
      artistName: "Vincent van Gogh",
      date: "1887",
      imageUrl: "https://example.com/full.jpg",
      thumbnailUrl: "https://example.com/thumb.jpg",
      classification: "Paintings",
      isPublicDomain: true,
    });

    expect(toArtworkSummary(artwork)).toEqual({
      id: "436524",
      title: "Sunflowers",
      artistName: "Vincent van Gogh",
      date: "1887",
      imageUrl: "https://example.com/thumb.jpg",
      imageAlt: "Sunflowers by Vincent van Gogh",
      museum: "The Metropolitan Museum of Art",
      classification: "Paintings",
      isPublicDomain: true,
    });
  });

  it("falls back to imageUrl when thumbnailUrl is missing", () => {
    const artwork = makeArtwork({
      imageUrl: "https://example.com/full.jpg",
      thumbnailUrl: undefined,
    });

    expect(toArtworkSummary(artwork).imageUrl).toBe(
      "https://example.com/full.jpg",
    );
  });
});