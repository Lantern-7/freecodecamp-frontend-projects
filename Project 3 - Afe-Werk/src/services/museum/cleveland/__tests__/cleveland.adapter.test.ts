import { describe, expect, it } from "vitest";

import {
  normalizeClevelandArtwork,
  normalizeClevelandCreator,
} from "../cleveland.adapter";

describe("normalizeClevelandArtwork", () => {
  it("normalizes standard Cleveland artwork fields and prefers print/web URLs", () => {
    const result = normalizeClevelandArtwork({
      id: 135299,
      title: "Adeline Ravoux",
      creation_date: "1890",
      technique: "oil on fabric",
      measurements: "Framed: 72.5 x 73.5 cm",
      department: "Modern European Painting and Sculpture",
      collection: "Mod Euro - Painting 1800-1960",
      type: "Painting",
      culture: ["Netherlands"],
      creditline: "Bequest of Leonard C. Hanna Jr.",
      wall_description:
        "Portrait with <a href=\"https://example.com\">link</a> &amp; detail.",
      url: "https://clevelandart.org/art/1958.31",
      share_license_status: "CC0",
      creators: [
        {
          id: 1844,
          name: "Vincent van Gogh",
          description: "Vincent van Gogh (Dutch, 1853–1890)",
          nationality: "Dutch",
        },
      ],
      images: {
        web: { url: "https://example.com/web.jpg" },
        print: { url: "https://example.com/print.jpg" },
      },
    });

    expect(result).toMatchObject({
      id: "cma:135299",
      source: {
        provider: "cleveland",
        museumName: "The Cleveland Museum of Art",
        originalId: "135299",
        artworkUrl: "https://clevelandart.org/art/1958.31",
      },
      title: "Adeline Ravoux",
      artistName: "Vincent van Gogh",
      culture: "Netherlands",
      dimensions: "Framed: 72.5 x 73.5 cm",
      imageUrl: "https://example.com/print.jpg",
      thumbnailUrl: "https://example.com/web.jpg",
      description: "Portrait with link & detail.",
      isPublicDomain: true,
      isHighlight: true,
    });
  });

  it("handles string culture, empty string creators, and object dimensions safely", () => {
    const result = normalizeClevelandArtwork({
      id: 999,
      title: null,
      culture: "France",
      creators: "",
      dimensions: { framed: "10x10" },
      measurements: "10 x 10 cm",
      share_license_status: "Copyrighted",
    });

    expect(result.title).toBe("Untitled");
    expect(result.artistName).toBe("Unknown artist");
    expect(result.culture).toBe("France");
    expect(result.dimensions).toBe("10 x 10 cm");
    expect(result.isPublicDomain).toBe(false);
  });
});

describe("normalizeClevelandCreator", () => {
  it("normalizes creator metadata, lifespan, and decodes HTML entities", () => {
    const result = normalizeClevelandCreator({
      id: 1844,
      name: "Vincent van Gogh",
      nationality: "Dutch",
      birth_year: "1853",
      death_year: "1890",
      description: "Vincent van Gogh (Dutch, 1853–1890)",
      biography: "Worked at Goupil &amp; Co. in The Hague.",
      artworks: [{ id: 1 }, { id: 2 }],
    });

    expect(result).toEqual({
      id: "1844",
      originalId: "1844",
      name: "Vincent van Gogh",
      nationality: "Dutch",
      lifespan: "1853–1890",
      description: "Vincent van Gogh (Dutch, 1853–1890)",
      biography: "Worked at Goupil & Co. in The Hague.",
      artworkCount: 2,
    });
  });
});
