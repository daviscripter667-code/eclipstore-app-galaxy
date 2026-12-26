import { unzipSync } from "fflate";

import type { StoreItem } from "./catalog";
import { fileNameFromUrl, isZipName, safeEntryPath } from "./files";
import { breathe, EmptyFileError, type InstallFn, type SavedFile } from "./install.shared";

// In the browser the file is read into memory; on a phone it is saved in the app's own storage.
export const install: InstallFn = async (item, onProgress, signal) => {
  const name = fileNameFromUrl(item.url);
  onProgress({ phase: "download", received: 0, total: null });
  const response = await fetch(item.url, { signal });
  if (!response.ok) throw new Error(`status ${response.status}`);
  const header = Number(response.headers.get("content-length"));
  const total = header > 0 ? header : null;

  const chunks: Uint8Array[] = [];
  let received = 0;
  const reader = response.body?.getReader();
  if (reader) {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      received += value.length;
      onProgress({ phase: "download", received, total });
    }
  }
  if (received === 0) throw new EmptyFileError();
  if (!isZipName(name)) return { files: [{ name, size: received }], extracted: false };

  const bytes = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  onProgress({ phase: "extract", done: 0, total: 1 });
  await breathe();
  const entries = Object.entries(unzipSync(bytes));
  const files: SavedFile[] = [];
  entries.forEach(([path, data], i) => {
    const parts = safeEntryPath(path);
    if (parts) files.push({ name: parts.join("/"), size: data.length });
    onProgress({ phase: "extract", done: i + 1, total: entries.length });
  });
  return { files, extracted: true };
};

export function uninstall(_item: StoreItem) {}
