import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { MuseumArtwork } from "../../services/museum";
import ExplorePage from "../ExplorePage";

const mockUseArtworkSearch = vi.fn();
const mockUseMuseumDepartments = vi.fn();

vi.mock("../../services/museum/queries", () => ({
  useArtworkSearch: (...args: unknown[]) => mockUseArtworkSearch(...args),
  useMuseumDepartments: () => mockUseMuseumDepartments(),
}));

const sampleArtworks: MuseumArtwork[] = [
  {
    id: "met:436524",
    source: {
      provider: "met",
      museumName: "The Metropolitan Museum of Art",
      originalId: "436524",
      artworkUrl: "https://www.metmuseum.org/art/collection/search/436524",
    },
    title: "Sunflowers",
    artistName: "Vincent van Gogh",
    date: "1887",
    imageUrl: "https://example.com/sunflowers.jpg",
    thumbnailUrl: "https://example.com/sunflowers-thumb.jpg",
    additionalImages: [],
    isPublicDomain: true,
    isHighlight: true,
  },
  {
    id: "met:436121",
    source: {
      provider: "met",
      museumName: "The Metropolitan Museum of Art",
      originalId: "436121",
      artworkUrl: "https://www.metmuseum.org/art/collection/search/436121",
    },
    title: "Bridge over a Pond of Water Lilies",
    artistName: "Claude Monet",
    date: "1899",
    imageUrl: "https://example.com/lilies.jpg",
    thumbnailUrl: "https://example.com/lilies-thumb.jpg",
    additionalImages: [],
    isPublicDomain: true,
    isHighlight: false,
  },
];

function renderExplore(initialUrl = "/explore") {
  return render(
    <MemoryRouter initialEntries={[initialUrl]}>
      <ExplorePage />
    </MemoryRouter>,
  );
}

describe("ExplorePage", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockUseMuseumDepartments.mockReturnValue({
      data: [
        { id: 11, name: "European Paintings" },
        { id: 19, name: "Photographs" },
      ],
      isLoading: false,
    });

    mockUseArtworkSearch.mockReturnValue({
      isLoading: false,
      isError: false,
      isSuccess: true,
      isFetching: false,
      isRefetching: false,
      data: {
        total: 42,
        artworks: sampleArtworks,
        failedObjectIds: [],
      },
      refetch: vi.fn(),
    });
  });

  it("renders loading skeleton while search is in progress", () => {
    mockUseArtworkSearch.mockReturnValue({
      isLoading: true,
      isError: false,
      isSuccess: false,
      isFetching: true,
      isRefetching: false,
    });

    renderExplore();

    expect(screen.getByLabelText("Loading artworks")).toBeInTheDocument();
  });

  it("renders error state and retries when Try again is clicked", async () => {
    const user = userEvent.setup();
    const refetch = vi.fn();

    mockUseArtworkSearch.mockReturnValue({
      isLoading: false,
      isError: true,
      isSuccess: false,
      isFetching: false,
      isRefetching: false,
      error: new TypeError("Failed to fetch"),
      refetch,
    });

    renderExplore();

    expect(screen.getByRole("alert")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /try again/i }));
    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it("renders artworks, partial failure notice, and pagination on success", () => {
    mockUseArtworkSearch.mockReturnValue({
      isLoading: false,
      isError: false,
      isSuccess: true,
      isFetching: false,
      isRefetching: false,
      data: {
        total: 42,
        artworks: sampleArtworks,
        failedObjectIds: [999],
      },
      refetch: vi.fn(),
    });

    renderExplore();

    expect(
      screen.getByRole("heading", { name: "Sunflowers" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Bridge over a Pond of Water Lilies"),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "1 artwork could not be loaded",
    );
    expect(
      screen.getByRole("navigation", { name: /pagination/i }),
    ).toBeInTheDocument();
  });

  it("renders empty state when no artworks match", () => {
    mockUseArtworkSearch.mockReturnValue({
      isLoading: false,
      isError: false,
      isSuccess: true,
      isFetching: false,
      isRefetching: false,
      data: {
        total: 0,
        artworks: [],
        failedObjectIds: [],
      },
      refetch: vi.fn(),
    });

    renderExplore();

    expect(
      screen.getByText(/no artworks matched your search and filters/i),
    ).toBeInTheDocument();
  });

  it("updates the search query when clicking a suggested topic", async () => {
    const user = userEvent.setup();
    renderExplore();

    await user.click(screen.getByRole("button", { name: "Portrait" }));

    expect(mockUseArtworkSearch).toHaveBeenLastCalledWith(
      expect.objectContaining({
        q: "Portrait",
        offset: 0,
      }),
    );
  });

  it("sorts rendered artworks when Sort by changes", async () => {
    const user = userEvent.setup();
    renderExplore();

    await user.selectOptions(screen.getByLabelText("Sort by"), "title-asc");

    const headings = screen
      .getAllByRole("heading", { level: 3 })
      .map((el) => el.textContent);

    expect(headings).toEqual([
      "Bridge over a Pond of Water Lilies",
      "Sunflowers",
    ]);
  });
});