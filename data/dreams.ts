export type Dream = {
  title: string;
  description: string;
  image?: string;
  imageFit?: "cover" | "contain";
  visual?: "youtube";
};

export const dreams: Dream[] = [
  {
    title: "Devenir pédiatre",
    description: "Aider les enfants, les rassurer et prendre soin d'eux.",
    image: "/pediatre.webp",
  },
  {
    title: "Voyager en Corée du Sud",
    description: "Découvrir Séoul, les cafés, la musique et les paysages.",
    image: "/pays/coree1.jpg",
  },
  {
    title: "Voyager au Japon",
    description: "Explorer Tokyo, les traditions, les lumières et la culture.",
    image: "/pays/japan.webp",
  },
  {
    title: "Atteindre 1 million d'abonnés",
    description: "Continuer à créer des vidéos et faire grandir ma chaîne.",
    visual: "youtube",
  },
  {
    title: "Découvrir de nouvelles passions",
    description: "Apprendre plein de choses et garder ma curiosité.",
    image: "/hobbies.webp",
    imageFit: "contain",
  },
];
