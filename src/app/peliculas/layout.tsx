import Link from "next/link";
import { Film, Heart } from "lucide-react";

export default function PeliculasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>

      {/* Navegación secundaria */}
      <div className="border-b border-white/10 bg-cine-tarjeta">
        <nav className="mx-auto flex max-w-7xl items-center gap-8 px-6 py-4 text-sm">

          <Link
            href="/peliculas"
            className="flex items-center gap-2 text-purple-300 transition hover:text-white"
          >
            <Film size={18} />
            Catálogo
          </Link>

          <Link
            href="/favoritos"
            className="flex items-center gap-2 text-gray-400 transition hover:text-cine-rosa"
          >
            <Heart size={18} />
            Mi colección
          </Link>

        </nav>
      </div>

      {children}

    </div>
  );
}