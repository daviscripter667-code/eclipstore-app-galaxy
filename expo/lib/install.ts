import { Directory, File, Paths } from "expo-file-system";
import { unzipSync } from "fflate";

import type { StoreItem } from "./catalog";
import { fileNameFromUrl, isZipName, safeEntryPath } from "./files";
import { breathe, EmptyFileError, type InstallFn, type SavedFile } from "./install.shared";

function folderFor(id: string) {
  return new Directory(Paths.document, "eclipstore", id);
}

export const install: InstallFn = async (item, onProgress, signal) => {
  const folder = folderFor(item.id);
  if (folder.exists) folder.delete();
  folder.create({ intermediates: true });

  const name = fileNameFromUrl(item.url);
  onProgress({ phase: "download", received: 0, total: null });
  const file = await File.downloadFileAsync(item.url, new File(folder, name), {
    idempotent: true,
    signal,
    onProgress: ({ bytesWritten, totalBytes }) =>
      onProgress({ phase: "download", received: bytesWritten, total: totalBytes > 0 ? totalBytes : null }),
  });

  const size = file.size ?? 0;
  if (size === 0) {
    folder.delete();
    throw new EmptyFileError();
  }
  if (!isZipName(name)) return { files: [{ name, size }], extracted: false };

  onProgress({ phase: "extract", done: 0, total: 1 });
  await breathe();
  const entries = Object.entries(unzipSync(await file.bytes()));
  const files: SavedFile[] = [];
  for (let i = 0; i < entries.length; i++) {
    if (signal.aborted) throw new Error("aborted");
    const [path, data] = entries[i];
    const parts = safeEntryPath(path);
    if (parts) {
      const parent = new Directory(folder, ...parts.slice(0, -1));
      if (!parent.exists) parent.create({ intermediates: true });
      const out = new File(parent, parts[parts.length - 1]);
      out.create({ overwrite: true });
      await out.write(data);
      files.push({ name: parts.join("/"), size: data.length });
    }
    onProgress({ phase: "extract", done: i + 1, total: entries.length });
    await breathe();
  }
  file.delete();
  return { files, extracted: true };
};

export function uninstall(item: StoreItem) {
  const folder = folderFor(item.id);
  if (folder.exists) folder.delete();
}
