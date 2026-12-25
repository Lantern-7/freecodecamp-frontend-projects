import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import ArtistsPage from "../ArtistsPage";
import ArtistProfilePage from "../ArtistProfilePage";

const mockUseArtistSearch = vi.fn();
const mockUseArtist = vi.fn();
const mockUseArtistArtworks = vi.fn();
const mockUseArtistPortrait = vi.fn();

vi.mock("../../services/museum/queries", () => ({
  useArtistSearch: (...args: unknown[]) => mockUseArtistSearch(...args),
  useArtist: (...args: unknown[]) => mockUseArtist(...args),
  useArtistArtworks: (...args: unknown[]) => mockUseArtistArtworks(...args),
  useArtistPortrait: (...args: unknown[]) => mockUseArtistPortrait(...args),
}));

describe("ArtistsPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseArtistPortrait.mockReturnValue({ data: null });
    mockUseArtistSearch.mockReturnValue({
      isLoading: false,
      isError: false,
      isSuccess: true,
      isRefetching: false,
      data: {
        total: 1,
        artists: [
          {
            id: "1844",
            originalId: "1844",
            name: "Claude Monet",
            nationality: "French",
            lifespan: "1840–1926",
            biography: "Founder of French Impressionism.",
          },
        ],
      },
      refetch: vi.fn(),
    });
  });

  it("renders featured Afewerk Tekle alongside live Cleveland artists", () => {
    render(
      <MemoryRouter initialEntries={["/artists"]}>
        <ArtistsPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Afewerk Tekle" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Claude Monet" }),
    ).toBeInTheDocument();
  });
});

describe("ArtistProfilePage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseArtistPortrait.mockReturnValue({ data: null });
    mockUseArtist.mockReturnValue({
      isLoading: false,
      isError: false,
      isSuccess: false,
      isRefetching: false,
    });
    mockUseArtistArtworks.mockReturnValue({
      isLoading: false,
      isError: false,
      isSuccess: true,
      isRefetching: false,
      data: [],
      refetch: vi.fn(),
    });
  });

  it("renders Afewerk Tekle curated signature works without querying museum artworks", () => {
    render(
      <MemoryRouter initialEntries={["/artists/afewerk-tekle"]}>
        <Routes>
          <Route path="/artists/:artistId" element={<ArtistProfilePage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Afewerk Tekle" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("The Total Liberation of Africa"),
    ).toBeInTheDocument();
    expect(mockUseArtistArtworks).toHaveBeenCalledWith(undefined, 6);
  });

  it("renders live Cleveland artist biography and works for numeric artist IDs", () => {
    mockUseArtist.mockReturnValue({
      isLoading: false,
      isError: false,
      isSuccess: true,
      isRefetching: false,
      data: {
        id: "1844",
        originalId: "1844",
        name: "Claude Monet",
        nationality: "French",
        lifespan: "1840–1926",
        biography: "Founder of French Impressionism.",
      },
    });

    mockUseArtistArtworks.mockReturnValue({
      isLoading: false,
      isError: false,
      isSuccess: true,
      isRefetching: false,
      data: [
        {
          id: "cma:136510",
          source: {
            provider: "cleveland",
            museumName: "The Cleveland Museum of Art",
            originalId: "136510",
            artworkUrl: "https://clevelandart.org/art/1960.81",
          },
          title: "Water Lilies (Agapanthus)",
          artistName: "Claude Monet",
          date: "c. 1915–26",
          additionalImages: [],
          isPublicDomain: true,
          isHighlight: true,
        },
      ],
      refetch: vi.fn(),
    });

    render(
      <MemoryRouter initialEntries={["/artists/1844"]}>
        <Routes>
          <Route path="/artists/:artistId" element={<ArtistProfilePage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Claude Monet" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Water Lilies (Agapanthus)"),
    ).toBeInTheDocument();
  });
});
