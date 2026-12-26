/** The file name a download link ends in, without query or fragment. */
export function fileNameFromUrl(url: string): string {
  const path = url.split(/[?#]/)[0];
  const last = path.slice(path.lastIndexOf("/") + 1);
  let name = last;
  try {
    name = decodeURIComponent(last);
  } catch {}
  return name || "download";
}

/** Only files named .zip are unpacked: .aab and .apk are zip containers too and must stay whole. */
export function isZipName(name: string): boolean {
  return /\.zip$/i.test(name.trim());
}

/** A zip entry's path made safe to write inside the app's folder; null for folders and paths that escape it. */
export function safeEntryPath(entry: string): string[] | null {
  if (entry.endsWith("/")) return null;
  const parts = entry.split(/[\\/]+/).filter((p) => p && p !== ".");
  if (parts.length === 0 || parts.includes("..")) return null;
  return parts;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let i = 0;
  while (value >= 1024 && i < units.length - 1) {
    value /= 1024;
    i++;
  }
  return `${value.toFixed(value < 10 ? 1 : 0).replace(".", ",")} ${units[i]}`;
}
