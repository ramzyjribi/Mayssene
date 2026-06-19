export type KpopProfile = {
  name: string;
  image: string;
  description: string;
};

export const favoriteGroups: KpopProfile[] = [
  {
    name: "BLACKPINK",
    image: "/groupes/blackpink.webp",
    description: "Une énergie forte, élégante et iconique.",
  },
  {
    name: "BABYMONSTER",
    image: "/groupes/babymonster.jpg",
    description: "Des voix puissantes et une présence incroyable.",
  },
  {
    name: "KATSEYE",
    image: "/groupes/katseye.jpg",
    description: "Un groupe moderne, international et inspirant.",
  },
  {
    name: "ILLIT",
    image: "/groupes/illit.webp",
    description: "Un univers frais, lumineux et très visuel.",
  },
];

export const favoriteBias: KpopProfile[] = [
  {
    name: "Rosé",
    image: "/bias/rosé.jpg",
    description: "Une voix douce et reconnaissable.",
  },
  {
    name: "Nayeon",
    image: "/bias/nayeon.webp",
    description: "Un sourire lumineux et beaucoup d'énergie.",
  },
  {
    name: "Rora",
    image: "/bias/rora.jpg",
    description: "Une présence calme et expressive.",
  },
  {
    name: "Pharita",
    image: "/bias/pharita.jpeg",
    description: "Une élégance naturelle et une belle voix.",
  },
  {
    name: "Ella",
    image: "/bias/ella.webp",
    description: "Un style moderne et créatif.",
  },
];
