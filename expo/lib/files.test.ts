import { expect, test } from "bun:test";

import { fileNameFromUrl, formatBytes, isZipName, safeEntryPath } from "./files";

test("only .zip downloads are extracted", () => {
  expect(isZipName("jogo.zip")).toBe(true);
  expect(isZipName("JOGO.ZIP")).toBe(true);
  expect(isZipName("hfp9v4.aab")).toBe(false);
  expect(isZipName("app.apk")).toBe(false);
});

test("file name comes from the link", () => {
  expect(fileNameFromUrl("https://files.catbox.moe/hfp9v4.aab")).toBe("hfp9v4.aab");
  expect(fileNameFromUrl("https://x.com/a/meu%20jogo.zip?dl=1")).toBe("meu jogo.zip");
});

test("zip entries cannot escape the app folder", () => {
  expect(safeEntryPath("pasta/arquivo.txt")).toEqual(["pasta", "arquivo.txt"]);
  expect(safeEntryPath("../../fora.txt")).toBeNull();
  expect(safeEntryPath("pasta/")).toBeNull();
});

test("sizes read in Portuguese", () => {
  expect(formatBytes(512)).toBe("512 B");
  expect(formatBytes(1536)).toBe("1,5 KB");
  expect(formatBytes(25 * 1024 * 1024)).toBe("25 MB");
});
