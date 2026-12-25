import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { MuseumArtwork } from "../../services/museum";
import ArtworkDetailPage from "../ArtworkDetailPage";

const mockUseArtwork = vi.fn();

vi.mock("../../services/museum/queries", () => ({
  useArtwork: (...args: unknown[]) => mockUseArtwork(...args),
}));

const longDescription =
  "A ".repeat(180).trim() + " final ending words for expansion.";

const sampleArtwork: MuseumArtwork = {
  id: "cma:136510",
  source: {
    provider: "cleveland",
    museumName: "The Cleveland Museum of Art",
    originalId: "136510",
    artworkUrl: "https://www.clevelandart.org/art/1960.81",
  },
  title: "Water Lilies (Agapanthus)",
  artistName: "Claude Monet",
  artistBio: "Claude Monet (French, 1840–1926)",
  date: "c. 1915–26",
  department: "Modern European Painting and Sculpture",
  classification: "Painting",
  medium: "Oil on canvas",
  dimensions: "201.3 x 425.6 cm",
  description: longDescription,
  imageUrl: "https://example.com/monet.jpg",
  thumbnailUrl: "https://example.com/monet-thumb.jpg",
  additionalImages: ["https://example.com/monet-detail.jpg"],
  isPublicDomain: true,
  isHighlight: true,
  creditLine: "John L. Severance Fund",
};

function renderDetail(path = "/artworks/136510") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/artworks/:artworkId" element={<ArtworkDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ArtworkDetailPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseArtwork.mockReturnValue({
      isLoading: false,
      isError: false,
      isSuccess: true,
      isRefetching: false,
      data: sampleArtwork,
      refetch: vi.fn(),
    });
  });

  it("renders loading skeleton while artwork is fetching", () => {
    mockUseArtwork.mockReturnValue({
      isLoading: true,
      isError: false,
      isSuccess: false,
      isRefetching: false,
    });

    renderDetail();
    expect(
      screen.getByLabelText("Loading artwork details"),
    ).toBeInTheDocument();
  });

  it("renders error state and triggers refetch on retry", async () => {
    const user = userEvent.setup();
    const refetch = vi.fn();

    mockUseArtwork.mockReturnValue({
      isLoading: false,
      isError: true,
      isSuccess: false,
      isRefetching: false,
      error: new RangeError("Invalid ID"),
      refetch,
    });

    renderDetail();
    expect(screen.getByRole("alert")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /try again/i }));
    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it("renders artwork details, metadata placard, and Read more toggle", async () => {
    const user = userEvent.setup();
    renderDetail();

    expect(
      screen.getByRole("heading", { name: "Water Lilies (Agapanthus)" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Claude Monet")).toBeInTheDocument();
    expect(screen.getByText("Oil on canvas")).toBeInTheDocument();

    const readMore = screen.getByRole("button", { name: /read more/i });
    await user.click(readMore);
    expect(
      screen.getByText(/final ending words for expansion/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /show less/i }),
    ).toBeInTheDocument();
  });

  it("opens, zooms, and closes the fullscreen ArtworkViewerModal", async () => {
    const user = userEvent.setup();
    renderDetail();

    await user.click(
      screen.getByRole("button", { name: /open fullscreen viewer/i }),
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByText("150%")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Close artwork viewer" }),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
