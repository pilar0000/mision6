import type { Metadata } from "next";
import { Heart } from "lucide-react";
import ColeccionFavoritos from "@/components/ColeccionFavoritos";

export const metadata: Metadata = {
  title: "Mis favoritos | CineVerse",
  description: "Tu colección personal de películas.",
};

export default function FavoritosPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">

      <div className="mb-10">
        <div className="mb-4 flex items-center gap-2 text-cine-rosa">
          <Heart size={22} />
          Tu espacio personal
        </div>

        <h1 className="text-4xl font-black md:text-6xl">
          Mis
          <span className="text-cine-rosa">
            {" "}favoritos.
          </span>
        </h1>

        <p className="mt-4 text-gray-400">
          Las historias que quieres volver a vivir.
        </p>
      </div>

      <ColeccionFavoritos />

    </main>
  );
}