export type YouTubeVideoType = "presentation" | "short" | "video";

export type YouTubeVideo = {
  title: string;
  type: YouTubeVideoType;
  url: string;
  thumbnail?: string;
  description: string;
  featured?: boolean;
};

export const youtubeChannelUrl = "https://youtube.com/@glow_chiyeonie";

export const youtubeVideos: YouTubeVideo[] = [
  {
    title: "Ma vidéo de présentation",
    type: "presentation",
    url: "https://www.youtube.com/watch?v=Qdq03ngI8Pw",
    description: "La vidéo à mettre en avant pour découvrir mon univers.",
    featured: true,
  },
  {
    title: "Short K-Pop 01",
    type: "short",
    url: "https://www.youtube.com/shorts/HQ3OHOhtrJg",
    description: "Un short rythmé autour de mes inspirations K-Pop.",
  },
  {
    title: "Short K-Pop 02",
    type: "short",
    url: "https://www.youtube.com/shorts/JECu-7W-Eow",
    description: "Un montage court avec énergie et style.",
  },
  {
    title: "Short K-Pop 03",
    type: "short",
    url: "https://www.youtube.com/shorts/r_SgzQw-Qi8",
    description: "Un format rapide à regarder et à partager.",
  },
  {
    title: "Short K-Pop 04",
    type: "short",
    url: "https://www.youtube.com/shorts/RtRfuClmpDQ",
    description: "Un autre extrait de mon univers vidéo.",
  },
  {
    title: "Short K-Pop 05",
    type: "short",
    url: "https://www.youtube.com/shorts/kfdIuaP_-Tg",
    description: "Un short pensé pour le rythme et les effets.",
  },
  {
    title: "Short K-Pop 06",
    type: "short",
    url: "https://www.youtube.com/shorts/0jRQRNg1Mjo",
    description: "Une création courte à retrouver sur YouTube.",
  },
];
