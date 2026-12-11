import Image from "next/image";
import BotonFavorito from "@/components/BotonFavorito";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Star,
  Clock,
  Calendar,
  Film,
  Clapperboard,
} from "lucide-react";
import { obtenerPelicula } from "@/lib/peliculas";

type Props = {
  params: Promise<{ slug: string }>;
};

// Metadatos personalizados para cada película
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const pelicula = obtenerPelicula(slug);

  if (!pelicula) {
    return {
      title: "Película no encontrada | CineVerse",
    };
  }

  return {
    title: `${pelicula.titulo} | CineVerse`,
    description: pelicula.descripcion,
  };
}

export default async function PeliculaPage({ params }: Props) {
  // Obtenemos el slug de la URL
  const { slug } = await params;

  // Buscamos la película
  const pelicula = obtenerPelicula(slug);

  // Si no existe, mostramos un error 404
  if (!pelicula) {
    notFound();
  }

  return (
    <main className="relative min-h-screen overflow-hidden">

      {/* Fondo cinematográfico */}
      <div className="absolute inset-0">
        <Image
          src={pelicula.imagen}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-15 blur-2xl"
        />

        <div className="absolute inset-0 bg-linear-to-b from-cine-fondo/30 to-cine-fondo" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-12">

        {/* Volver al catálogo */}
        <Link
          href="/peliculas"
          className="mb-10 inline-flex items-center gap-2 text-gray-400 transition hover:text-cine-violeta"
        >
          <ArrowLeft size={20} />
          Volver al catálogo
        </Link>

        <div className="grid items-center gap-12 md:grid-cols-[1fr_2fr]">

          {/* Cartel */}
          <div className="relative mx-auto aspect-[2/3] w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-cine-violeta/20">
            <Image
              src={pelicula.imagen}
              alt={`Cartel de ${pelicula.titulo}`}
              fill
              sizes="(max-width: 768px) 90vw, 384px"
              className="object-cover"
            />
          </div>

          {/* Información de la película */}
          <div>
            <span className="rounded-full bg-cine-violeta/20 px-4 py-2 text-sm text-purple-300">
              {pelicula.genero}
            </span>

            <h1 className="mt-6 text-5xl font-black md:text-7xl">
              {pelicula.titulo}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-6 text-gray-300">

              <span className="flex items-center gap-2 text-xl font-bold text-yellow-400">
                <Star size={24} fill="currentColor" />
                {pelicula.puntuacion}/10
              </span>

              <span className="flex items-center gap-2">
                <Calendar size={18} />
                {pelicula.anio}
              </span>

              <span className="flex items-center gap-2">
                <Clock size={18} />
                {pelicula.duracion} min
              </span>

            </div>

            <div className="mt-10">
              <h2 className="mb-3 text-2xl font-bold">
                Sinopsis
              </h2>

              <p className="text-lg leading-relaxed text-gray-400">
                {pelicula.descripcion}
              </p>
            </div>

            <div className="mt-8">
                <BotonFavorito slug={pelicula.slug} />
            </div>

            {/* Información adicional */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Clapperboard className="mb-3 text-cine-violeta" />
                <p className="text-sm text-gray-400">Dirección</p>
                <p className="mt-1 font-bold">
                  {pelicula.director}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Film className="mb-3 text-cine-rosa" />
                <p className="text-sm text-gray-400">Género</p>
                <p className="mt-1 font-bold">
                  {pelicula.genero}
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}