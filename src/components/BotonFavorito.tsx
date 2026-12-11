'use client';

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import {
  obtenerFavoritos,
  alternarFavorito,
} from "@/lib/favoritos";

export default function BotonFavorito({
  slug,
}: {
  slug: string;
}) {
  const [favorito, setFavorito] = useState(false);

  useEffect(() => {
    setFavorito(obtenerFavoritos().includes(slug));
  }, [slug]);

  function cambiarFavorito() {
    const nuevosFavoritos = alternarFavorito(slug);

    setFavorito(nuevosFavoritos.includes(slug));
  }

  return (
    <button
      onClick={cambiarFavorito}
      aria-pressed={favorito}
      className={`inline-flex items-center gap-3 rounded-xl
        border px-6 py-4 font-bold transition ${
        favorito
          ? "border-cine-rosa bg-cine-rosa/20 text-cine-rosa"
          : "border-white/20 bg-white/5 text-white hover:border-cine-rosa hover:text-cine-rosa"
      }`}
    >
      <Heart
        size={22}
        fill={favorito ? "currentColor" : "none"}
      />

      {favorito
        ? "Añadida a favoritos"
        : "Añadir a favoritos"}
    </button>
  );
}