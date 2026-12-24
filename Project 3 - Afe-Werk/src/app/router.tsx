
import { Route, Routes } from "react-router";

import { MainLayout } from "../components/layout/MainLayout";
import { PagePlaceholder } from "../pages/PagePlaceholder";
import { NotFoundPage } from "../pages/NotFoundPage";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Main pages */}
        <Route
          path="/"
          element={
            <PagePlaceholder
              title="Welcome to AFE-WERK"
              description="Discover art, explore history, and experience culture. The museum homepage will be implemented in the next milestone."
            />
          }
        />

        <Route
          path="/explore"
          element={
            <PagePlaceholder
              title="Explore Artworks"
              description="Discover artworks from museums around the world."
            />
          }
        />

        {/* Artwork pages */}
        <Route
          path="/artworks/:artworkId"
          element={
            <PagePlaceholder
              title="Artwork Details"
              description="Explore artwork information, historical context, and artist details."
            />
          }
        />

        {/* Artist pages */}
        <Route
          path="/artists"
          element={
            <PagePlaceholder
              title="Artists"
              description="Discover artists and explore their contributions to art history."
            />
          }
        />

        <Route
          path="/artists/:artistId"
          element={
            <PagePlaceholder
              title="Artist Profile"
              description="Explore an artist's biography, artistic style, and associated artworks."
            />
          }
        />

        {/* Movement pages */}
        <Route
          path="/movements"
          element={
            <PagePlaceholder
              title="Art Movements"
              description="Explore the artistic movements that shaped the history of art."
            />
          }
        />

        <Route
          path="/movements/:movementId"
          element={
            <PagePlaceholder
              title="Movement Details"
              description="Discover the history, characteristics, and influential artists of this movement."
            />
          }
        />

        {/* Exhibition pages */}
        <Route
          path="/exhibitions"
          element={
            <PagePlaceholder
              title="Exhibitions"
              description="Explore curated exhibitions featuring artworks from different cultures and periods."
            />
          }
        />

        <Route
          path="/exhibitions/:exhibitionId"
          element={
            <PagePlaceholder
              title="Exhibition Details"
              description="Explore the artworks and stories included in this exhibition."
            />
          }
        />

        {/* Other museum features */}
        <Route
          path="/timeline"
          element={
            <PagePlaceholder
              title="Art History Timeline"
              description="Explore the development of art across historical periods."
            />
          }
        />

        <Route
          path="/collections"
          element={
            <PagePlaceholder
              title="My Collections"
              description="Save and organize artworks into personal collections."
            />
          }
        />

        <Route
          path="/collections/:collectionId"
          element={
            <PagePlaceholder
              title="Collection Details"
              description="Explore the artworks saved in this personal collection."
            />
          }
        />

        <Route
          path="/compare"
          element={
            <PagePlaceholder
              title="Compare Artworks"
              description="Compare two artworks and examine their differences."
            />
          }
        />

        <Route
          path="/about"
          element={
            <PagePlaceholder
              title="About AFE-WERK"
              description="Learn about the purpose, inspiration, and vision behind the digital museum."
            />
          }
        />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
