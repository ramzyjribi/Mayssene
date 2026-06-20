export type GuestbookRelation = "Papa" | "Maman" | "Sœur" | "Famille" | "Amis";

export type GuestbookMessage = {
  author: string;
  relation: GuestbookRelation;
  message: string;
};

export const guestbookMessages: GuestbookMessage[] = [
  {
    author: "Papa",
    relation: "Papa",
    message: `Ma chère Mayssene,

Je veux simplement que tu saches à quel point je t'aime et combien je suis fier de toi.

Je te souhaite une vie remplie de bonheur, de réussite, de beaux rêves et de merveilleux souvenirs. Continue à croire en toi, à sourire, à apprendre et à poursuivre tes rêves.

Peu importe où la vie te mènera, tu pourras toujours compter sur mon amour et mon soutien.

Je t'aime très fort.

❤️ Papa`,
  },
  {
    author: "Maman",
    relation: "Maman",
    message: "Message à compléter...",
  },
  {
    author: "Amany",
    relation: "Sœur",
    message: "Message à compléter...",
  },
  {
    author: "Mami",
    relation: "Famille",
    message: "Message à compléter...",
  },
];
