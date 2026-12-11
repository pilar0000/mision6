import Image from "next/image";
import Link from "next/link";
import { Star, Clock, ArrowUpRight } from "lucide-react";
import type { Pelicula } from "@/lib/peliculas";

export default function PeliculaCard({
  pelicula,
}: {
  pelicula: Pelicula;
}) {
  return (
    <Link
      href={`/peliculas/${pelicula.slug}`}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-cine-tarjeta transition duration-300 hover:-translate-y-2 hover:border-cine-violeta hover:shadow-lg hover:shadow-cine-violeta/20"
    >
      {/* Cartel de la película */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <Image
          src={pelicula.imagen}
          alt={`Cartel de ${pelicula.titulo}`}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

        {/* Puntuación */}
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/80 px-3 py-1 text-sm font-bold text-yellow-400">
          <Star size={15} fill="currentColor" />
          {pelicula.puntuacion}
        </div>

        {/* Género */}
        <span className="absolute bottom-3 left-3 rounded-full bg-cine-violeta px-3 py-1 text-xs font-medium text-white">
          {pelicula.genero}
        </span>
      </div>

      {/* Información */}
      <div className="p-4">
        <h2 className="truncate text-lg font-bold transition group-hover:text-cine-violeta">
          {pelicula.titulo}
        </h2>

        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-400">
          <span>{pelicula.anio}</span>

          <span className="flex items-center gap-1">
            <Clock size={14} />
            {pelicula.duracion} min
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-sm text-purple-300">
          Ver película
          <ArrowUpRight size={18} />
        </div>
      </div>
    </Link>
  );
}