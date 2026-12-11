'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { peliculas } from "@/lib/peliculas";
import {
  obtenerFavoritos,
  alternarFavorito,
} from "@/lib/favoritos";
import PeliculaCard from "@/components/PeliculaCard";

export default function ColeccionFavoritos() {
  const [favoritos, setFavoritos] = useState<string[]>([]);

  useEffect(() => {
    setFavoritos(obtenerFavoritos());
  }, []);

  const coleccion = peliculas.filter((pelicula) =>
    favoritos.includes(pelicula.slug)
  );

  function eliminarFavorito(slug: string) {
    setFavoritos(alternarFavorito(slug));
  }

  return (
    <section>
      {coleccion.length === 0 ? (
        <div className="flex flex-col items-center py-24 text-center">

          <Heart
            size={70}
            className="mb-6 text-cine-rosa"
          />

          <h2 className="text-3xl font-bold">
            Tu colección está vacía
          </h2>

          <p className="mt-4 text-gray-400">
            Guarda las películas que más te gusten
            y encuéntralas siempre aquí.
          </p>

          <Link
            href="/peliculas"
            className="mt-8 rounded-xl bg-linear-to-r from-cine-violeta to-cine-rosa px-6 py-3 font-bold text-white"
          >
            Descubrir películas
          </Link>

        </div>
      ) : (
        <>
          <p className="mb-6 text-gray-400">
            {coleccion.length} películas guardadas
          </p>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {coleccion.map((pelicula) => (
              <div key={pelicula.id} className="flex flex-col gap-3">

                <PeliculaCard pelicula={pelicula} />

                <button
                  onClick={() =>
                    eliminarFavorito(pelicula.slug)
                  }
                  className="flex items-center justify-center gap-2 rounded-xl border border-cine-rosa/30 py-3 text-sm text-cine-rosa transition hover:bg-cine-rosa/10"
                >
                  <Trash2 size={16} />
                  Quitar de favoritos
                </button>

              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}