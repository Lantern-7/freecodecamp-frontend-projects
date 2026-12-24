import { Button } from "./components/ui/Button";
import { Container } from "./components/ui/Container";
import { SectionHeading } from "./components/ui/SectionHeading";

function HomePage() {
  return (
    <main className="min-h-screen bg-background py-20">
      <Container>
        <SectionHeading
          eyebrow="The Digital Museum of Art"
          title="Discover the stories behind the world's greatest artworks."
          description="Explore artistic movements, historical masterpieces, and cultural heritage from museums around the world."
        />

        <div className="mt-8 flex flex-wrap gap-4">
          <Button>Explore Collection</Button>
          <Button variant="secondary">Learn More</Button>
          <Button variant="ghost">Discover Artists</Button>
        </div>
      </Container>
    </main>
  );
}

export default function App() {
  return <HomePage />;
}