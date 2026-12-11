'use client';

import { useState, useEffect } from "react";
import { Search, SlidersHorizontal, Film } from "lucide-react";
import type { Pelicula } from "@/lib/peliculas";
import PeliculaCard from "@/components/PeliculaCard";

export default function CatalogoPeliculas() {
  const [peliculas, setPeliculas] = useState<Pelicula[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [genero, setGenero] = useState("Todos");
  const [orden, setOrden] = useState("normal");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Consultamos nuestra propia API
  useEffect(() => {
    const controlador = new AbortController();

    async function cargarPeliculas() {
      try {
        const respuesta = await fetch("/api/peliculas", {
          signal: controlador.signal,
        });

        if (!respuesta.ok) {
          throw new Error("No se pudieron cargar las películas");
        }

        const datos = await respuesta.json();
        setPeliculas(datos);
      } catch {
        if (!controlador.signal.aborted) {
          setError("Ha ocurrido un error al cargar el catálogo.");
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    cargarPeliculas();

    return () => controlador.abort();
  }, []);

  // Obtenemos los géneros disponibles sin repetirlos
  const generos = [
    "Todos",
    ...new Set(peliculas.map((pelicula) => pelicula.genero)),
  ];

  // Filtramos las películas
  const peliculasFiltradas = peliculas.filter((pelicula) => {
    const coincideTitulo = pelicula.titulo
      .toLowerCase()
      .includes(busqueda.toLowerCase().trim());

    const coincideGenero =
      genero === "Todos" || pelicula.genero === genero;

    return coincideTitulo && coincideGenero;
  });

  // Ordenamos los resultados
  if (orden === "puntuacion") {
    peliculasFiltradas.sort(
      (a, b) => b.puntuacion - a.puntuacion
    );
  } else if (orden === "recientes") {
    peliculasFiltradas.sort((a, b) => b.anio - a.anio);
  } else if (orden === "alfabetico") {
    peliculasFiltradas.sort((a, b) =>
      a.titulo.localeCompare(b.titulo)
    );
  }

  if (cargando) {
    return (
      <p role="status" className="py-20 text-center text-purple-300">
        Cargando películas...
      </p>
    );
  }

  if (error) {
    return (
      <p role="alert" className="py-20 text-center text-red-400">
        {error}
      </p>
    );
  }

  return (
    <section>

      {/* Buscador y selector de orden */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row">

        <div className="relative flex-1">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-cine-violeta"
          />

          <input
            type="search"
            aria-label="Buscar películas"
            placeholder="Busca tu próxima película..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-cine-tarjeta py-4 pl-12 pr-4 text-white placeholder:text-gray-500 focus-visible:outline-2 focus-visible:outline-cine-violeta"
          />
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-cine-tarjeta px-4">
          <SlidersHorizontal
            size={18}
            className="text-cine-violeta"
          />

          <select
            aria-label="Ordenar películas"
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
            className="w-full bg-cine-tarjeta py-4 text-sm text-white"
          >
            <option value="normal">Orden predeterminado</option>
            <option value="puntuacion">Mejor puntuación</option>
            <option value="recientes">Más recientes</option>
            <option value="alfabetico">Orden alfabético</option>
          </select>
        </div>

      </div>

      {/* Filtros por género */}
      <div className="mb-8 flex flex-wrap gap-3">
        {generos.map((item) => (
          <button
            key={item}
            aria-pressed={genero === item}
            onClick={() => setGenero(item)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              genero === item
                ? "bg-cine-violeta text-black"
                : "border border-white/10 bg-cine-tarjeta text-gray-400 hover:border-cine-violeta hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Número de resultados */}
      <p role="status" className="mb-6 text-sm text-gray-400">
        {peliculasFiltradas.length} películas encontradas
      </p>

      {/* Resultados */}
      {peliculasFiltradas.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
          {peliculasFiltradas.map((pelicula) => (
            <PeliculaCard
              key={pelicula.id}
              pelicula={pelicula}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-20 text-center">
          <Film size={60} className="mb-5 text-cine-violeta" />

          <h2 className="text-2xl font-bold">
            No encontramos ninguna película
          </h2>

          <p className="mt-3 text-gray-400">
            Prueba con otro título o género.
          </p>

          <button
            onClick={() => {
              setBusqueda("");
              setGenero("Todos");
              setOrden("normal");
            }}
            className="mt-6 rounded-xl bg-cine-violeta px-6 py-3 font-bold text-black"
          >
            Limpiar filtros
          </button>
        </div>
      )}

    </section>
  );
}