
import { Logo } from "./components/common/Logo";
import { ArtworkGrid } from "./components/common/ArtworkGrid";
import { ArtistCard } from "./components/common/ArtistCard";
import { ContentSection } from "./components/common/ContentSection";
import { Container } from "./components/ui/Container";
import { Button } from "./components/ui/Button";
import { sampleArtworks, sampleArtists } from "./data/sampleContent";

function App() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border py-6">
        <Container>
          <Logo />
        </Container>
      </header>

      <ContentSection
        eyebrow="Explore the collection"
        title="Featured Masterpieces"
        description="Discover remarkable works of art from different periods and cultures."
        action={
          <Button variant="secondary">
            Explore All
          </Button>
        }
      >
        <ArtworkGrid artworks={sampleArtworks} columns={4} />
      </ContentSection>

      <ContentSection
        eyebrow="Meet the creators"
        title="Renowned Artists"
        description="Discover the artists whose work has shaped art history."
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sampleArtists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </ContentSection>
    </main>
  );
}

export default App;
