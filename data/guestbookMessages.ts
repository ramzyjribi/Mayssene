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
    message: "Message à compléter...",
  },
  {
    author: "Maman",
    relation: "Maman",
    message: "Message à compléter...",
  },
  {
    author: "Sœur",
    relation: "Sœur",
    message: "Message à compléter...",
  },
  {
    author: "Famille",
    relation: "Famille",
    message: "Message à compléter...",
  },
];
