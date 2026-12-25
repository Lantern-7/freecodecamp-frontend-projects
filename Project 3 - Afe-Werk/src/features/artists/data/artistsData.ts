import type { ArtistSummary } from "../../../types/artist";

export interface CuratedArtistWork {
  title: string;
  date: string;
  medium: string;
  location: string;
  description: string;
}

export interface ArtistProfile extends ArtistSummary {
  movements: string[];
  biography: string;
  notableWorks: string[];
  curatedWorks?: CuratedArtistWork[];
  metQuery?: string;
}

export const ARTISTS_CATALOG: ArtistProfile[] = [
  {
    id: "afewerk-tekle",
    name: "Afewerk Tekle",
    lifespan: "1932–2012",
    nationality: "Ethiopian",
    description:
      "Pioneer of modern Ethiopian art celebrated for monumental stained glass, portraiture, and cultural synthesis.",
    imageAlt: "Portrait of Afewerk Tekle",
    movements: ["Modernism", "African Modernism"],
    biography:
      "Afewerk Tekle was one of Ethiopia's most influential twentieth-century artists and the inspiration behind AFE-WERK. Educated in London and deeply rooted in Ethiopian visual traditions, he bridged classical European techniques with Ethiopian Orthodox iconography, bold color harmonies, and themes of heritage and unity.",
    notableWorks: [
      "The Total Liberation of Africa (Africa Hall, Addis Ababa)",
      "Maskal Flower",
      "Self-Portrait",
    ],
    curatedWorks: [
      {
        title: "The Total Liberation of Africa",
        date: "1961",
        medium: "Monumental stained-glass triptych",
        location: "Africa Hall, Addis Ababa, Ethiopia",
        description:
          "A towering three-panel stained-glass work depicting Africa's past struggles, present unity, and future aspirations.",
      },
      {
        title: "Maskal Flower",
        date: "1959",
        medium: "Oil on canvas",
        location: "National Museum of Ethiopia, Addis Ababa",
        description:
          "A celebrated portrait symbolizing renewal, cultural pride, and the bright yellow Adey Abeba blooms of the Ethiopian New Year.",
      },
      {
        title: "Self-Portrait",
        date: "1950s",
        medium: "Oil on canvas",
        location: "Villa Alpha Collection, Addis Ababa",
        description:
          "An intimate early study combining disciplined European tonal modeling with expressive color.",
      },
    ],
  },
  {
    id: "vincent-van-gogh",
    name: "Vincent van Gogh",
    lifespan: "1853–1890",
    nationality: "Dutch",
    description:
      "Known for expressive brushwork, vivid colors, and emotionally powerful landscapes.",
    imageAlt: "Portrait of Vincent van Gogh",
    movements: ["Post-Impressionism"],
    biography:
      "Vincent van Gogh was a Dutch Post-Impressionist painter whose bold use of color, impasto brushwork, and emotional directness reshaped modern painting. Over a decade of intense creation, he produced landscapes, portraits, and still lifes that continue to resonate worldwide.",
    notableWorks: ["The Starry Night", "Sunflowers", "Irises"],
    metQuery: "Vincent van Gogh",
  },
  {
    id: "claude-monet",
    name: "Claude Monet",
    lifespan: "1840–1926",
    nationality: "French",
    description:
      "A leading Impressionist painter whose work explored light, atmosphere, and nature.",
    imageAlt: "Portrait of Claude Monet",
    movements: ["Impressionism"],
    biography:
      "Oscar-Claude Monet was a founder of French Impressionism and a lifelong observer of changing daylight and atmosphere. Painting outdoors and in series—from haystacks and cathedrals to his water-lily pond at Giverny—Monet transformed how artists captured fleeting visual perception.",
    notableWorks: [
      "Impression, Sunrise",
      "Water Lilies",
      "Bridge over a Pond of Water Lilies",
    ],
    metQuery: "Claude Monet",
  },
  {
    id: "katsushika-hokusai",
    name: "Katsushika Hokusai",
    lifespan: "1760–1849",
    nationality: "Japanese",
    description:
      "A celebrated ukiyo-e artist recognized for influential landscape prints.",
    imageAlt: "Portrait of Katsushika Hokusai",
    movements: ["Ukiyo-e", "Edo Period Art"],
    biography:
      "Katsushika Hokusai was a master Japanese printmaker and painter of the Edo period. His series Thirty-Six Views of Mount Fuji—especially The Great Wave off Kanagawa—revolutionized landscape printmaking and exerted a lasting influence on European Impressionists and modern graphic art.",
    notableWorks: [
      "The Great Wave off Kanagawa",
      "Fine Wind, Clear Morning (Red Fuji)",
      "Hokusai Manga",
    ],
    metQuery: "Katsushika Hokusai",
  },
  {
    id: "rembrandt-van-rijn",
    name: "Rembrandt van Rijn",
    lifespan: "1606–1669",
    nationality: "Dutch",
    description:
      "Master of the Dutch Golden Age renowned for dramatic chiaroscuro and psychological portraiture.",
    imageAlt: "Portrait of Rembrandt van Rijn",
    movements: ["Baroque", "Dutch Golden Age"],
    biography:
      "Rembrandt Harmenszoon van Rijn was a defining painter, draughtsman, and printmaker of the Dutch Golden Age. Through subtle control of light and shadow, he brought extraordinary humanity and introspection to biblical scenes, group portraits, and self-portraits.",
    notableWorks: [
      "The Night Watch",
      "Aristotle with a Bust of Homer",
      "Self-Portrait (1660)",
    ],
    metQuery: "Rembrandt",
  },
  {
    id: "paul-cezanne",
    name: "Paul Cézanne",
    lifespan: "1839–1906",
    nationality: "French",
    description:
      "Post-Impressionist pioneer whose geometric approach to form laid the foundation for Cubism.",
    imageAlt: "Portrait of Paul Cézanne",
    movements: ["Post-Impressionism", "Early Modernism"],
    biography:
      "Paul Cézanne bridged nineteenth-century Impressionism and twentieth-century Cubism. By constructing landscapes and still lifes from planes of color and underlying geometric structure, he inspired generations of modern artists including Picasso and Matisse.",
    notableWorks: [
      "Mont Sainte-Victoire",
      "The Card Players",
      "Still Life with Apples",
    ],
    metQuery: "Paul Cézanne",
  },
];

export function getArtistById(
  artistId: string | undefined,
): ArtistProfile | undefined {
  if (!artistId) {
    return undefined;
  }

  return ARTISTS_CATALOG.find((artist) => artist.id === artistId);
}