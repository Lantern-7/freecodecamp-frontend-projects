import type { ArtworkSummary } from "../types/artwork";
import type { ArtistSummary } from "../types/artist";

export const featuredArtworks: ArtworkSummary[] = [
  {
    id: "136510",
    title: "Water Lilies (Agapanthus)",
    artistName: "Claude Monet",
    date: "c. 1915–26",
    imageUrl: "https://openaccess-cdn.clevelandart.org/1960.81/1960.81_web.jpg",
    imageAlt: "Water Lilies (Agapanthus) by Claude Monet",
    museum: "The Cleveland Museum of Art",
    classification: "Painting",
    isPublicDomain: true,
  },
  {
    id: "125249",
    title: "The Large Plane Trees (Road Menders at Saint-Rémy)",
    artistName: "Vincent van Gogh",
    date: "1889",
    imageUrl: "https://openaccess-cdn.clevelandart.org/1947.209/1947.209_web.jpg",
    imageAlt:
      "The Large Plane Trees (Road Menders at Saint-Rémy) by Vincent van Gogh",
    museum: "The Cleveland Museum of Art",
    classification: "Painting",
    isPublicDomain: true,
  },
  {
    id: "122351",
    title:
      "The Burning of the Houses of Lords and Commons, 16 October 1834",
    artistName: "Joseph Mallord William Turner",
    date: "1835",
    imageUrl: "https://openaccess-cdn.clevelandart.org/1942.647/1942.647_web.jpg",
    imageAlt:
      "The Burning of the Houses of Lords and Commons, 16 October 1834 by Joseph Mallord William Turner",
    museum: "The Cleveland Museum of Art",
    classification: "Painting",
    isPublicDomain: true,
  },
];

export const popularArtists: ArtistSummary[] = [
  {
    id: "vincent-van-gogh",
    name: "Vincent van Gogh",
    lifespan: "1853–1890",
    nationality: "Dutch",
    description:
      "Known for expressive brushwork, vivid colors, and emotionally powerful landscapes.",
    imageAlt: "Portrait of Vincent van Gogh",
  },
  {
    id: "claude-monet",
    name: "Claude Monet",
    lifespan: "1840–1926",
    nationality: "French",
    description:
      "A leading Impressionist painter whose work explored light, atmosphere, and nature.",
    imageAlt: "Portrait of Claude Monet",
  },
  {
    id: "katsushika-hokusai",
    name: "Katsushika Hokusai",
    lifespan: "1760–1849",
    nationality: "Japanese",
    description:
      "A celebrated ukiyo-e artist recognized for influential landscape prints.",
    imageAlt: "Portrait of Katsushika Hokusai",
  },
];

export const featuredMovements = [
  {
    id: "renaissance",
    name: "Renaissance",
    period: "14th–17th century",
    description:
      "A renewed exploration of classical ideas, human expression, perspective, and artistic technique.",
    number: "01",
  },
  {
    id: "impressionism",
    name: "Impressionism",
    period: "19th century",
    description:
      "An artistic movement focused on light, color, atmosphere, and everyday scenes.",
    number: "02",
  },
  {
    id: "cubism",
    name: "Cubism",
    period: "Early 20th century",
    description:
      "A new visual language that represented subjects through geometric forms and multiple viewpoints.",
    number: "03",
  },
  {
    id: "surrealism",
    name: "Surrealism",
    period: "20th century",
    description:
      "An exploration of dreams, imagination, and unexpected combinations of images.",
    number: "04",
  },
];

export const curatedExhibitions = [
  {
    id: "light-and-landscape",
    title: "The Language of Light",
    category: "Painting and atmosphere",
    description:
      "Explore how artists have used light, shadow, and color to transform the natural world.",
    artworkCount: "12 artworks",
    number: "01",
  },
  {
    id: "human-expression",
    title: "The Human Expression",
    category: "Portraiture and identity",
    description:
      "Discover how artists across different periods have represented human identity and emotion.",
    artworkCount: "16 artworks",
    number: "02",
  },
  {
    id: "forms-of-modernity",
    title: "Forms of Modernity",
    category: "Modern and contemporary art",
    description:
      "Follow the changing visual language of art through abstraction and experimentation.",
    artworkCount: "14 artworks",
    number: "03",
  },
];