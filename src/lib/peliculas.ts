export type Pelicula = {
  id: number;
  slug: string;
  titulo: string;
  genero: string;
  anio: number;
  duracion: number;
  puntuacion: number;
  director: string;
  descripcion: string;
  imagen: string;
  destacada: boolean;
};

export const peliculas: Pelicula[] = [
  {
    id: 1,
    slug: "interstellar",
    titulo: "Interstellar",
    genero: "Ciencia ficción",
    anio: 2014,
    duracion: 169,
    puntuacion: 9.2,
    director: "Christopher Nolan",
    descripcion:
      "Un grupo de exploradores viaja más allá de nuestra galaxia en busca de un nuevo hogar para la humanidad.",
    imagen: "/images/interstellar.jpg",
    destacada: true,
  },
  {
    id: 2,
    slug: "barbie",
    titulo: "Barbie",
    genero: "Comedia",
    anio: 2023,
    duracion: 114,
    puntuacion: 8.1,
    director: "Greta Gerwig",
    descripcion:
      "Barbie abandona su mundo perfecto para descubrir la realidad y encontrar su propia identidad.",
    imagen: "/images/barbie.jpg",
    destacada: true,
  },
  {
    id: 3,
    slug: "oppenheimer",
    titulo: "Oppenheimer",
    genero: "Drama",
    anio: 2023,
    duracion: 180,
    puntuacion: 9.0,
    director: "Christopher Nolan",
    descripcion:
      "La historia del físico que lideró el desarrollo de la bomba atómica y las consecuencias de su descubrimiento.",
    imagen: "/images/oppenheimer.jpg",
    destacada: true,
  },
  {
    id: 4,
    slug: "dune",
    titulo: "Dune: Parte dos",
    genero: "Ciencia ficción",
    anio: 2024,
    duracion: 166,
    puntuacion: 8.9,
    director: "Denis Villeneuve",
    descripcion:
      "Paul Atreides se une a los fremen mientras lucha por cambiar el destino del universo.",
    imagen: "/images/dune.jpg",
    destacada: true,
  },
  {
    id: 5,
    slug: "la-la-land",
    titulo: "La La Land",
    genero: "Musical",
    anio: 2016,
    duracion: 128,
    puntuacion: 8.7,
    director: "Damien Chazelle",
    descripcion:
      "Una aspirante a actriz y un pianista de jazz intentan cumplir sus sueños en Los Ángeles.",
    imagen: "/images/la-la-land.jpg",
    destacada: false,
  },
  {
    id: 6,
    slug: "origen",
    titulo: "Origen",
    genero: "Ciencia ficción",
    anio: 2010,
    duracion: 148,
    puntuacion: 9.1,
    director: "Christopher Nolan",
    descripcion:
      "Un especialista en infiltrarse en los sueños recibe una misión que desafía los límites de la realidad.",
    imagen: "/images/origen.jpg",
    destacada: false,
  },
  {
    id: 7,
    slug: "el-caballero-oscuro",
    titulo: "El caballero oscuro",
    genero: "Acción",
    anio: 2008,
    duracion: 152,
    puntuacion: 9.3,
    director: "Christopher Nolan",
    descripcion:
      "Batman se enfrenta al Joker, un criminal dispuesto a sembrar el caos en Gotham.",
    imagen: "/images/el-caballero-oscuro.jpg",
    destacada: false,
  },
  {
    id: 8,
    slug: "spider-man",
    titulo: "Spider-Man: Cruzando el Multiverso",
    genero: "Animación",
    anio: 2023,
    duracion: 140,
    puntuacion: 8.8,
    director: "Joaquim Dos Santos, Kemp Powers y Justin K. Thompson",
    descripcion:
      "Miles Morales emprende una aventura a través del multiverso junto a otras versiones de Spider-Man.",
    imagen: "/images/spider-man.jpg",
    destacada: false,
  },
];

// Buscar una película mediante su slug
export function obtenerPelicula(slug: string) {
  return peliculas.find((pelicula) => pelicula.slug === slug);
}

// Obtener las películas destacadas
export function obtenerDestacadas() {
  return peliculas.filter((pelicula) => pelicula.destacada);
}