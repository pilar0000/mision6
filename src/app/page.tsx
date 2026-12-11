import Link from "next/link";
import { Play, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 py-20">

        {/* Iluminación decorativa */}
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cine-violeta/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cine-rosa/20 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cine-violeta/30 bg-cine-violeta/10 px-4 py-2 text-sm text-purple-300">
            <Sparkles size={16} />
            Tu universo cinematográfico
          </div>

          <h1 className="text-5xl font-black tracking-tight md:text-8xl">
            El cine comienza
            <span className="block bg-gradient-to-r from-cine-violeta to-cine-rosa bg-clip-text text-transparent">
              contigo.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg text-gray-400">
            Descubre nuevas historias, explora tus géneros favoritos
            y encuentra la película perfecta para cada momento.
          </p>

          <Link
            href="/peliculas"
            className="mt-10 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cine-violeta to-cine-rosa px-8 py-4 font-bold text-white transition hover:scale-105 motion-reduce:transition-none"
          >
            <Play size={20} />
            Explorar películas
          </Link>

        </div>
      </section>
    </main>
  );
}