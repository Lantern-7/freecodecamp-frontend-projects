
import type { ArtworkSummary } from "../types/artwork";
import type { ArtistSummary } from "../types/artist";

export const sampleArtworks: ArtworkSummary[] = [
  {
    id: "artwork-001",
    title: "The Starry Night",
    artistName: "Vincent van Gogh",
    date: "1889",
    imageAlt: "The Starry Night by Vincent van Gogh",
    museum: "Museum of Modern Art",
    classification: "Painting",
    isPublicDomain: true,
  },
  {
    id: "artwork-002",
    title: "Mona Lisa",
    artistName: "Leonardo da Vinci",
    date: "c. 1503–1519",
    imageAlt: "Mona Lisa by Leonardo da Vinci",
    museum: "Louvre Museum",
    classification: "Painting",
    isPublicDomain: true,
  },
  {
    id: "artwork-003",
    title: "The Great Wave off Kanagawa",
    artistName: "Katsushika Hokusai",
    date: "c. 1831",
    imageAlt: "The Great Wave off Kanagawa by Katsushika Hokusai",
    museum: "The Metropolitan Museum of Art",
    classification: "Woodblock print",
    isPublicDomain: true,
  },
  {
    id: "artwork-004",
    title: "Girl with a Pearl Earring",
    artistName: "Johannes Vermeer",
    date: "c. 1665",
    imageAlt: "Girl with a Pearl Earring by Johannes Vermeer",
    museum: "Mauritshuis",
    classification: "Painting",
    isPublicDomain: false,
  },
];

export const sampleArtists: ArtistSummary[] = [
  {
    id: "artist-001",
    name: "Vincent van Gogh",
    lifespan: "1853–1890",
    nationality: "Dutch",
    description:
      "A post-impressionist painter known for expressive brushwork and vivid colors.",
  },
  {
    id: "artist-002",
    name: "Leonardo da Vinci",
    lifespan: "1452–1519",
    nationality: "Italian",
    description:
      "A Renaissance artist and polymath known for his paintings and scientific studies.",
  },
  {
    id: "artist-003",
    name: "Katsushika Hokusai",
    lifespan: "1760–1849",
    nationality: "Japanese",
    description:
      "An influential ukiyo-e artist recognized for his landscape prints.",
  },
];
