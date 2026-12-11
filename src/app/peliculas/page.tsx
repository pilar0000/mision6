import type { Metadata } from "next";
import { Film } from "lucide-react";
import CatalogoPeliculas from "@/components/CatalogoPeliculas";

export const metadata: Metadata = {
  title: "Catálogo de películas | CineVerse",
  description: "Descubre todas las películas de CineVerse.",
};

export default function PeliculasPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">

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
      </div>

      <CatalogoPeliculas />

    </main>
  );
}