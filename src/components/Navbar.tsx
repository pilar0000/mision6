import Link from "next/link";
import { Clapperboard, Heart, Film, Tv } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-cine-fondo/95 backdrop-blur-lg">

      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Clapperboard className="text-cine-violeta" size={30} />

          <span className="text-2xl font-black tracking-tight">
            CINE<span className="text-cine-violeta">VERSE</span>
          </span>
        </Link>

        {/* Enlaces de navegación */}
        <div className="flex items-center gap-5 text-sm md:gap-8">

          <Link href="/" className="transition hover:text-cine-violeta">
            Inicio
          </Link>

          <Link
            href="/peliculas"
            className="flex items-center gap-2 transition hover:text-cine-violeta"
          >
            <Film size={18} />
            Películas
          </Link>


          <Link
            href="/cartelera"
            className="flex items-center gap-2 transition hover:text-cine-violeta"
            >
                <Tv size={18} />
                Cartelera
            </Link>

          <Link
            href="/favoritos"
            className="flex items-center gap-2 transition hover:text-cine-rosa"
          >
            <Heart size={18} />
            Favoritos
          </Link>

        </div>
      </nav>
    </header>
  );
}