import type { Metadata } from "next";
import { Film } from "lucide-react";
import { peliculas } from "@/lib/peliculas";
import PeliculaCard from "@/components/PeliculaCard";

export const metadata: Metadata = {
  title: "Catálogo de películas | CineVerse",
  description: "Descubre todas las películas de CineVerse.",
};

export default function PeliculasPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">

      {/* Cabecera del catálogo */}
      <div className="mb-10">
        <div className="mb-4 flex items-center gap-2 text-cine-violeta">
          <Film size={22} />
          <span className="font-semibold">
            Nuestro catálogo
          </span>
        </div>

        <h1 className="text-4xl font-black md:text-6xl">
          Explora las
          <span className="text-cine-violeta"> películas.</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Encuentra tu próxima historia favorita.
        </p>

        <p className="mt-6 text-sm text-gray-500">
          {peliculas.length} películas disponibles
        </p>
      </div>

      {/* Cuadrícula de películas */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
        {peliculas.map((pelicula) => (
          <PeliculaCard
            key={pelicula.id}
            pelicula={pelicula}
          />
        ))}
      </div>

    </main>
  );
}