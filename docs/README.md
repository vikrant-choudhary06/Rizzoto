# Rizzoto product documentation

A standalone, black-background documentation website for owners and staff.
Sixteen guides cover the actual restaurant and hotel workflows. This site does
not require the API, Supabase, credentials, a framework or third-party services.
Search runs locally in the visitor's browser. There are no external fonts,
analytics, cookies or tracking scripts.

## Cloudflare Pages — Git deployment

Create a **Pages** project and connect this repository. Use:

| Setting                | Value           |
| ---------------------- | --------------- |
| Production branch      | `main`          |
| Framework preset       | `None`          |
| Root directory         | `docs`          |
| Build command          | `npm run build` |
| Build output directory | `dist`          |
| Environment variables  | None required   |

The project name can be `rizzoto-docs`. Node 22 is suitable if a Node version
override is needed. The build only copies public files into `docs/dist`. No
database URL, backend API token or runtime binding belongs in this project.
Connect a custom domain, such as `docs.your-domain`, after the Pages deployment
works. Keep the public product link in `index.html` current if the main app moves.

## Direct upload

From the repository root:

```sh
node docs/build.mjs
```

Upload the **contents of `docs/dist`** as the Pages deployment. `index.html` must
be at the uploaded root. Do not upload the repository or parent folder.

## Local preview

```sh
node docs/serve.mjs
```

Open `http://127.0.0.1:4173`. Set `PORT` to override the port. This server binds
only to localhost and is a development helper; Pages serves the built static
files directly. No package installation is needed for either helper.

## Editing

- `content.js`: public guides, navigation labels and search content.
- `index.html`: introduction and shared layout.
- `styles.css`: responsive black theme and accessible focus states.
- `app.js`: hash routing, search dialog, mobile navigation and page outline.
- `_headers`: Cloudflare Pages security headers, copied into the deployment.
- `404.html`: real not-found page; guide URLs use hashes, e.g. `/#/hotel`.

Keep guides aligned with actual screens and permissions. Do not claim the
deferred QR ordering feature, OTA integrations, gateway collection or offline
hotel operation is available. Update relevant guides when those capabilities
actually ship. The documentation is English; examples are explanatory and do
not represent customer records.

The source folder is independent of the existing app workspaces. It does not
change the POS, API, Windows installer or their deployments.
