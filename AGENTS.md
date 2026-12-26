<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

# eclipStore

- The product is an Expo phone app under `expo/`; the TanStack Start web app at the root is only its landing page, with no backend. Why: the user asked for an iPhone and Android app, then a site to download it.
- Store items live in `expo/lib/catalog.ts`; adding one there is all a new title needs. Why: no backend yet.
- Downloading and unpacking go through `expo/lib/install.ts` (phone) and `install.web.ts` (Quick view), sharing types in `install.shared.ts`. Why: file storage differs per platform.
- Only files named `.zip` are extracted (`isZipName` in `expo/lib/files.ts`); `.aab`/`.apk` stay whole. Why: they are zip containers that must not be unpacked.
- The landing page's download link and listed titles live in `src/lib/site.ts`. Why: one place to change when the real link arrives.
- Both the phone app and the site are dark in every appearance, sharing the eclipse palette. Why: one brand across both.
