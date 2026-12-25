import type { MuseumArtwork } from "../../../services/museum";

interface ArtworkMetadataListProps {
  artwork: MuseumArtwork;
}

interface MetadataRow {
  label: string;
  value?: string;
}

export function ArtworkMetadataList({ artwork }: ArtworkMetadataListProps) {
  const rows: MetadataRow[] = [
    { label: "Date", value: artwork.date },
    { label: "Museum", value: artwork.source.museumName },
    { label: "Department", value: artwork.department },
    { label: "Classification", value: artwork.classification },
    { label: "Medium", value: artwork.medium },
    { label: "Dimensions", value: artwork.dimensions },
    { label: "Period", value: artwork.period },
    { label: "Culture", value: artwork.culture },
    { label: "Credit Line", value: artwork.creditLine },
    { label: "Rights", value: artwork.rightsAndReproduction },
  ].filter((row) => Boolean(row.value));

  return (
    <dl className="divide-y divide-border border-y border-border">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[160px_1fr] sm:gap-6"
        >
          <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
            {row.label}
          </dt>
          <dd className="text-sm leading-6 text-foreground">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}