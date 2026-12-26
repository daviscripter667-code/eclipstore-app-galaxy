import type { StoreItem } from "./catalog";

export type SavedFile = { name: string; size: number };
export type InstallResult = { files: SavedFile[]; extracted: boolean };
export type InstallProgress =
  | { phase: "download"; received: number; total: number | null }
  | { phase: "extract"; done: number; total: number };

export type InstallFn = (
  item: StoreItem,
  onProgress: (p: InstallProgress) => void,
  signal: AbortSignal,
) => Promise<InstallResult>;

/** The link answered with a file that has nothing in it. */
export class EmptyFileError extends Error {
  constructor() {
    super("empty file");
    this.name = "EmptyFileError";
  }
}

// Lets the progress bar paint between heavy steps.
export const breathe = () => new Promise<void>((resolve) => setTimeout(resolve, 0));
