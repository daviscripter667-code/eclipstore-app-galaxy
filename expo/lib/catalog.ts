export type StoreItem = {
  id: string;
  name: string;
  kind: "App" | "Jogo";
  blurb: string;
  url: string;
};

// The store's catalogue. Add an item here and it shows up in the list.
export const catalog: StoreItem[] = [
  {
    id: "hfp9v4",
    name: "Astra AI",
    kind: "App",
    blurb: "Assistente de inteligência artificial.",
    url: "https://files.catbox.moe/hfp9v4.aab",
  },
];
