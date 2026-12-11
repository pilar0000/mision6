import Link from "next/link";
import {
  Play,
  Sparkles,
  Film,
  Heart,
  ArrowRight,
  Tv,
} from "lucide-react";
import { obtenerDestacadas, peliculas } from "@/lib/peliculas";
import PeliculaCard from "@/components/PeliculaCard";

export default function Home() {
  const destacadas = obtenerDestacadas();
  const totalGeneros = new Set(
    peliculas.map((pelicula) => pelicula.genero)
  ).size;

  return (
    <main>

      {/* Presentación principal */}
      <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-6 py-20">

        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cine-violeta/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cine-rosa/20 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cine-violeta/30 bg-cine-violeta/10 px-4 py-2 text-sm text-purple-300">
            <Sparkles size={16} />
            Tu universo cinematográfico
          </div>

          <h1 className="text-5xl font-black tracking-tight md:text-8xl">
            El cine comienza
            <span className="block bg-linear-to-r from-cine-violeta to-cine-rosa bg-clip-text text-transparent">
              contigo.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg text-gray-400">
            Descubre nuevas historias, explora tus géneros
            favoritos y encuentra la película perfecta
            para cada momento.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link
              href="/peliculas"
              className="inline-flex items-center gap-3 rounded-xl bg-linear-to-r from-cine-violeta to-cine-rosa px-8 py-4 font-bold text-white transition hover:opacity-80"
            >
              <Play size={20} />
              Explorar películas
            </Link>

            <Link
              href="/favoritos"
              className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/5 px-8 py-4 font-bold transition hover:border-cine-rosa"
            >
              <Heart size={20} />
              Mis favoritos
            </Link>

          </div>
        </div>
      </section>

      {/* Películas destacadas */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cine-violeta">
              Nuestra selección
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              Películas destacadas
            </h2>

            <p className="mt-3 text-gray-400">
              Historias que merecen ser vistas.
            </p>
          </div>

          <Link
            href="/peliculas"
            className="flex items-center gap-2 text-purple-300 hover:text-white"
          >
            Ver todo el catálogo
            <ArrowRight size={20} />
          </Link>

        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {destacadas.map((pelicula) => (
            <PeliculaCard
              key={pelicula.id}
              pelicula={pelicula}
            />
          ))}
        </div>

      </section>

      {/* Estadísticas */}
      <section className="border-y border-white/10 bg-cine-tarjeta">

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 text-center md:grid-cols-4">

          <div>
            <p className="text-4xl font-black text-cine-violeta">
              {peliculas.length}
            </p>
            <p className="mt-2 text-gray-400">Películas</p>
          </div>

          <div>
            <p className="text-4xl font-black text-cine-rosa">
              {totalGeneros}
            </p>
            <p className="mt-2 text-gray-400">Géneros</p>
          </div>

          <div>
            <p className="text-4xl font-black text-cine-violeta">
              {destacadas.length}
            </p>
            <p className="mt-2 text-gray-400">Destacadas</p>
          </div>

          <div>
            <p className="text-4xl font-black text-cine-rosa">
              100%
            </p>
            <p className="mt-2 text-gray-400">Pasión por el cine</p>
          </div>

        </div>
      </section>

      {/* Acceso a la cartelera */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="rounded-3xl border border-cine-violeta/30 bg-linear-to-r from-cine-violeta/10 to-cine-rosa/10 p-8 text-center md:p-16">

          <Tv
            size={50}
            className="mx-auto mb-6 text-cine-violeta"
          />

          <h2 className="text-3xl font-black md:text-5xl">
            ¿Qué vemos hoy?
          </h2>

          <p className="mt-4 text-gray-400">
            Consulta la programación de televisión
            actualizada a través de TVmaze.
          </p>

          <Link
            href="/cartelera"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-cine-violeta px-6 py-4 font-bold text-black transition hover:bg-purple-400"
          >
            Ver cartelera
            <ArrowRight size={20} />
          </Link>

        </div>
      </section>

      {/* Pie de página */}
      <footer className="border-t border-white/10 px-6 py-10 text-center">

        <div className="mb-4 flex items-center justify-center gap-2">
          <Film className="text-cine-violeta" />

          <span className="text-xl font-black">
            CINE<span className="text-cine-violeta">VERSE</span>
          </span>
        </div>

        <p className="text-sm text-gray-400">
          Tu próxima película empieza aquí.
        </p>

        <p className="mt-4 text-xs text-gray-500">
          Proyecto académico · Web Development I · U-tad · 2026
        </p>

      </footer>

    </main>
  );
}