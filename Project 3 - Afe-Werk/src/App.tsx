
import { Button } from "./components/ui/Button";
import { Container } from "./components/ui/Container";
import { SectionHeading } from "./components/ui/SectionHeading";
import { Card } from "./components/ui/Card";
import { Input } from "./components/ui/Input";

function App() {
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

        <Card className="mt-10 max-w-md p-6">
          <h3 className="mb-4 font-serif text-xl">
            Explore the collection
          </h3>

          <Input
            label="Search artworks"
            placeholder="Enter an artwork or artist name..."
          />
        </Card>
      </Container>
    </main>
  );
}

export default App;
