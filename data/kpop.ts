export type KpopProfile = {
  name: string;
  image: string;
  description: string;
  presentation: string;
  whyILike: string;
  sourceUrl: string;
  sourceLabel: string;
};

export const favoriteGroups: KpopProfile[] = [
  {
    name: "BLACKPINK",
    image: "/groupes/blackpink.webp",
    description: "Une énergie forte, élégante et iconique.",
    presentation:
      "BLACKPINK est un groupe de quatre membres — Jisoo, Jennie, Rosé et Lisa — formé par YG Entertainment. Leur univers mêle pop, hip-hop et performances très visuelles, avec une identité centrée sur la confiance et l'affirmation de soi.",
    whyILike:
      "J'aime leur mélange de puissance et d'élégance. Chaque membre a une couleur bien à elle, mais leurs voix, leur rap et leur présence se complètent dès qu'elles montent sur scène.",
    sourceUrl: "https://www.ygfamily.com/en/artists/blackpink/main",
    sourceLabel: "Profil officiel YG",
  },
  {
    name: "BABYMONSTER",
    image: "/groupes/babymonster.jpg",
    description: "Des voix puissantes et une présence incroyable.",
    presentation:
      "BABYMONSTER est un groupe de sept membres — Ruka, Pharita, Asa, Ahyeon, Rami, Rora et Chiquita — créé par YG Entertainment. Le groupe réunit des profils venus de Corée du Sud, du Japon et de Thaïlande, avec une forte place donnée au chant, au rap et à la danse.",
    whyILike:
      "J'aime leur énergie et la puissance de leurs voix. Elles peuvent passer du chant au rap avec beaucoup d'assurance, tout en gardant une vraie complicité dans leurs performances.",
    sourceUrl: "https://www.ygfamily.com/en/artists/babymonster/main",
    sourceLabel: "Profil officiel YG",
  },
  {
    name: "KATSEYE",
    image: "/groupes/katseye.jpg",
    description: "Un groupe moderne, international et inspirant.",
    presentation:
      "KATSEYE est un groupe pop mondial de six membres — Daniela, Lara, Manon, Megan, Sophia et Yoonchae — formé à l'issue de Dream Academy par HYBE et Geffen Records. Leurs cultures et leurs parcours différents nourrissent une identité résolument internationale.",
    whyILike:
      "J'aime leur diversité et leur façon de former une équipe très naturelle. Leurs chorégraphies sont précises, leurs personnalités restent reconnaissables et leur énergie donne envie de danser.",
    sourceUrl: "https://www.katseye.world/the-members/",
    sourceLabel: "Site officiel KATSEYE",
  },
  {
    name: "ILLIT",
    image: "/groupes/illit.webp",
    description: "Un univers frais, lumineux et très visuel.",
    presentation:
      "ILLIT réunit Yunah, Minju, Moka, Wonhee et Iroha. Formé par BELIFT LAB après l'émission R U Next?, le groupe a débuté en 2024 avec l'EP Super Real Me et le titre Magnetic, dans un univers pop frais et rêveur.",
    whyILike:
      "J'aime leurs mélodies légères, leurs chorégraphies pleines de petits détails et leur esthétique lumineuse. Leur univers paraît doux et magique, tout en restant très moderne.",
    sourceUrl: "https://beliftlab.com/artist/profile/ILLIT",
    sourceLabel: "Profil officiel BELIFT LAB",
  },
];

export const favoriteBias: KpopProfile[] = [
  {
    name: "Rosé",
    image: "/bias/rosé.jpg",
    description: "Une voix douce et reconnaissable.",
    presentation:
      "Rosé est chanteuse au sein de BLACKPINK et mène aussi une carrière solo. Née en Nouvelle-Zélande et élevée en Australie, elle chante, écrit et joue notamment de la guitare et du piano.",
    whyILike:
      "J'aime sa voix immédiatement reconnaissable et la façon dont elle transmet les émotions. Sur scène comme dans ses chansons plus intimes, elle garde une élégance et une sensibilité qui lui ressemblent.",
    sourceUrl: "https://www.ygfamily.com/en/artists/blackpink/main",
    sourceLabel: "Profil officiel BLACKPINK",
  },
  {
    name: "Ahyeon",
    image: "/bias/Ahyeon.webp",
    description: "Charme naturel et talent remarquable.",
    presentation:
      "Ahyeon est une membre de BABYMONSTER connue pour sa polyvalence : elle chante, rappe et danse. Elle parle aussi coréen, anglais et chinois, et occupe souvent une place très dynamique dans les performances du groupe.",
    whyILike:
      "J'aime sa puissance et sa capacité à tout faire avec beaucoup d'énergie. Elle attire le regard sur scène, mais ce sont surtout sa voix, sa polyvalence et son enthousiasme qui la rendent inspirante.",
    sourceUrl: "https://www.ygfamily.com/en/artists/babymonster/main",
    sourceLabel: "Profil officiel BABYMONSTER",
  },
  {
    name: "Rora",
    image: "/bias/rora.jpg",
    description: "Une présence calme et expressive.",
    presentation:
      "Rora est une vocaliste sud-coréenne de BABYMONSTER. Elle joue également du piano et apporte au groupe une couleur vocale posée, qui contraste avec les passages plus explosifs de leurs chansons.",
    whyILike:
      "J'aime son timbre chaleureux et sa manière calme d'occuper la scène. Elle n'a pas besoin d'en faire trop pour être expressive, et sa voix apporte beaucoup de profondeur aux chansons.",
    sourceUrl: "https://www.ygfamily.com/en/artists/babymonster/main",
    sourceLabel: "Profil officiel BABYMONSTER",
  },
  {
    name: "Pharita",
    image: "/bias/pharita.jpeg",
    description: "Une élégance naturelle et une belle voix.",
    presentation:
      "Pharita est une chanteuse thaïlandaise de BABYMONSTER. Elle parle thaï, anglais et coréen, et se distingue par une présence gracieuse ainsi qu'une voix claire dans les harmonies du groupe.",
    whyILike:
      "J'aime son élégance naturelle et la douceur lumineuse de sa voix. Elle paraît très posée, mais elle sait aussi donner de la force aux moments importants d'une performance.",
    sourceUrl: "https://www.ygfamily.com/en/artists/babymonster/main",
    sourceLabel: "Profil officiel BABYMONSTER",
  },
  {
    name: "Ella",
    image: "/bias/ella.webp",
    description: "Un style moderne et créatif.",
    presentation:
      "Ella est une chanteuse américano-coréenne du groupe MEOVV. Avant ses débuts musicaux en 2024, elle avait déjà travaillé comme mannequin et actrice, une expérience qui se retrouve dans son aisance face à la caméra.",
    whyILike:
      "J'aime ses expressions très naturelles et son style moderne. Elle a une présence élégante héritée de la mode, tout en montrant une vraie envie de progresser comme chanteuse et artiste.",
    sourceUrl: "https://www.meovv.com/",
    sourceLabel: "Site officiel MEOVV",
  },
  {
    name: "Daniela",
    image: "/bias/daniella.webp",
    description: "Danse précise et personnalité rayonnante.",
    presentation:
      "Daniela est une chanteuse et danseuse américaine de KATSEYE. Formée à plusieurs styles, notamment les danses latines et de salon, elle a participé très jeune à des compétitions télévisées avant de rejoindre Dream Academy.",
    whyILike:
      "J'aime l'énergie qu'elle apporte dès qu'elle danse. Ses mouvements sont précis, ses expressions sont fortes et sa personnalité rayonnante donne beaucoup de vie aux performances de KATSEYE.",
    sourceUrl: "https://www.katseye.world/the-members/",
    sourceLabel: "Profil officiel KATSEYE",
  },
];
