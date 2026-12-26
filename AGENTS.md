# eclipStore

- The product is an Expo phone app under `expo/`; there is no web app or backend. Why: the user asked for an iPhone and Android app.
- Store items live in `expo/lib/catalog.ts`; adding one there is all a new title needs. Why: no backend yet.
- Downloading and unpacking go through `expo/lib/install.ts` (phone) and `install.web.ts` (Quick view), sharing types in `install.shared.ts`. Why: file storage differs per platform.
- Only files named `.zip` are extracted (`isZipName` in `expo/lib/files.ts`); `.aab`/`.apk` stay whole. Why: they are zip containers that must not be unpacked.
