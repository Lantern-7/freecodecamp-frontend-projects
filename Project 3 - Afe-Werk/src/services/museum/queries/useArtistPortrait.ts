import { useQuery } from "@tanstack/react-query";

interface WikipediaSummaryResponse {
  thumbnail?: {
    source?: string;
  };
}

async function fetchArtistPortrait(
  artistName: string,
  signal?: AbortSignal,
): Promise<string | null> {
  const slug = encodeURIComponent(artistName.trim().replace(/\s+/g, "_"));
  const response = await fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`,
    {
      headers: { Accept: "application/json" },
      signal,
    },
  );

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as WikipediaSummaryResponse;
  return data.thumbnail?.source ?? null;
}

export function useArtistPortrait(
  artistName: string | undefined,
  enabled = true,
) {
  const cleanName = artistName?.trim() ?? "";

  return useQuery({
    queryKey: ["artist-portrait", cleanName],
    queryFn: ({ signal }) => fetchArtistPortrait(cleanName, signal),
    enabled: enabled && cleanName.length > 0,
    staleTime: 1000 * 60 * 60 * 24,
    retry: false,
  });
}
