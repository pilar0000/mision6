import { describe, it, expect } from "vitest";
import {
  obtenerPelicula,
  obtenerDestacadas,
  peliculas,
} from "../lib/peliculas";

describe("Catálogo de CineVerse", () => {

  // Caso normal: una película existente
  it("encuentra una película por su slug", () => {
    const pelicula = obtenerPelicula("interstellar");

    expect(pelicula?.titulo).toBe("Interstellar");
    expect(pelicula?.anio).toBe(2014);
  });

  // Caso límite: una película inexistente
  it("devuelve undefined si la película no existe", () => {
    const pelicula = obtenerPelicula("inventada");

    expect(pelicula).toBeUndefined();
  });

  // Caso límite: búsqueda vacía
  it("no encuentra películas con un slug vacío", () => {
    expect(obtenerPelicula("")).toBeUndefined();
  });

  // Comprobar el filtrado de películas destacadas
  it("devuelve únicamente las películas destacadas", () => {
    const destacadas = obtenerDestacadas();

    expect(destacadas).toHaveLength(4);

    expect(
      destacadas.every((pelicula) => pelicula.destacada)
    ).toBe(true);
  });

  // Evitar conflictos entre rutas dinámicas
  it("todas las películas tienen un slug único", () => {
    const slugs = peliculas.map(
      (pelicula) => pelicula.slug
    );

    expect(new Set(slugs).size).toBe(peliculas.length);
  });

});