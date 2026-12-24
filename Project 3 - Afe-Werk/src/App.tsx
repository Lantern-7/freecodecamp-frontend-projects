import { Routes, Route } from 'react-router'

function HomePage() {
  return (
    <main className="min-h-screen bg-[#171717] text-[#F5F0E8]">
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#B89B62]">
          The Digital Museum of Art
        </p>

        <h1 className="text-6xl font-serif font-bold tracking-wider md:text-8xl">
          AFE-WERK
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-neutral-400 md:text-lg">
          Discover art. Explore history. Experience culture.
        </p>
      </section>
    </main>
  )
}

function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#171717] text-[#F5F0E8]">
      <h1 className="text-3xl font-serif">404 — Page not found</h1>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}