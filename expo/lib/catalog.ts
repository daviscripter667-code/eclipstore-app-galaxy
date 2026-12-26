import { driveDownloadUrl } from "./files";

export type StoreItem = {
  id: string;
  name: string;
  kind: "App" | "Jogo";
  blurb: string;
  url: string;
  /** File name to save under, for links that do not end in one. */
  file?: string;
};

// The store's catalogue. Add an item here and it shows up in the list.
export const catalog: StoreItem[] = [
  {
    id: "astra-ai",
    name: "Astra AI",
    kind: "App",
    blurb: "Assistente de inteligência artificial.",
    url: driveDownloadUrl("1Jsuwc3e9PU7KXujgiw08fJI0pbV-BOxe"),
    file: "astra-ai.aab",
  },
];
