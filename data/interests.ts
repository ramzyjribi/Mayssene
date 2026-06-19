export type Interest = {
  icon: string;
  title: string;
  description: string;
};

export const currentInterests: Interest[] = [
  {
    icon: "🎵",
    title: "K-Pop",
    description: "Des chorés, des clips, des voix et beaucoup d'énergie.",
  },
  {
    icon: "💃",
    title: "Danse",
    description: "Bouger, apprendre et refaire les passages préférés.",
  },
  {
    icon: "🎮",
    title: "Roblox",
    description: "Créer des histoires et retrouver mes mondes favoris.",
  },
  {
    icon: "🎬",
    title: "Montage vidéo",
    description: "Assembler les moments, les effets et le rythme.",
  },
  {
    icon: "🎨",
    title: "Décoration",
    description: "Imaginer des ambiances jolies, douces et personnelles.",
  },
];

export const futureInterests: Interest[] = [
  {
    icon: "📚",
    title: "Lecture",
    description: "Découvrir de nouvelles histoires à mon rythme.",
  },
  {
    icon: "📸",
    title: "Photographie",
    description: "Capturer les détails, les couleurs et les souvenirs.",
  },
  {
    icon: "🎨",
    title: "Peinture",
    description: "Essayer d'autres façons de créer avec les mains.",
  },
  {
    icon: "🧪",
    title: "Sciences",
    description: "Comprendre ce qui se cache derrière le monde.",
  },
  {
    icon: "🩺",
    title: "Médecine",
    description: "Apprendre comment prendre soin des enfants.",
  },
];

export const universeCards = [
  {
    title: "K-Pop",
    text: "Mes groupes, mes bias et les chansons qui me donnent envie de danser.",
    href: "#kpop",
  },
  {
    title: "Roblox",
    text: "Mes jeux favoris, les décors et les petites histoires que j'imagine.",
    href: "#roblox",
  },
  {
    title: "Danse",
    text: "Les chorégraphies que j'apprends et celles que j'aimerais maîtriser.",
    href: "#studio",
  },
  {
    title: "Création vidéo",
    text: "Montage, shorts, effets et storytelling pour ma chaîne YouTube.",
    href: "#youtube",
  },
  {
    title: "Voyages",
    text: "La Corée du Sud et le Japon, deux rêves que je garde près de moi.",
    href: "#reves",
  },
] as const;
