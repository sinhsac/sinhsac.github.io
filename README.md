# sinhsac.github.io

Central GitHub Pages documentation hub and shared UI shell for all **[sinhsac](https://github.com/sinhsac)** repositories.

- **Live Portal**: [https://sinhsac.github.io/](https://sinhsac.github.io/)
- **Universal Guide Reader**: `https://sinhsac.github.io/guide.html?repo=<repository-name>`

## Architecture

This repository powers both the main portal and the shared navigation shell loaded by every per-repository documentation site:

| File | Role |
| :--- | :--- |
| `index.html` | Main landing portal with Featured Guides, filterable 26-repository directory, and Sibling Ecosystem showcase. |
| `guide.html` | Universal README documentation viewer (`?repo=<name>`) with live TOC, heading anchors, relative asset rewriting, and copy-code buttons. |
| `data/projects.js` | Single source of truth for all repositories, branches, categories, and sibling ecosystem links. |
| `assets/shared.css` | Shared light/dark responsive design system loaded by the hub and all per-repo `/docs` sites. |
| `assets/guide-shell.js` | Shared navbar (Projects & Ecosystem menus, `Ctrl+K` quick search, theme toggle), sidebar, right-hand TOC scroll-spy, and copy-code buttons. |

## Dedicated Per-Repository Guide Sites

Each flagship repository publishes its own static guide from `/docs` and inherits the unified menu and theme from `https://sinhsac.github.io/assets/`:

- **[VieNeu Studio](https://sinhsac.github.io/vieneu-studio/)**
- **[Android Camera MCP](https://sinhsac.github.io/android-camera-mcp/)**
- **[Where Is My PDF](https://sinhsac.github.io/where-is-my-pdf/)**
- **[Auto Payment](https://sinhsac.github.io/auto-payment/)**
- **[Auto Payment Android](https://sinhsac.github.io/auto-payment-android/)**
- **[Immich Life Timeline](https://sinhsac.github.io/immich-life-timeline/)**
- **[PhotoSync](https://sinhsac.github.io/photosync/)**
- **[Canon SELPHY CP720](https://sinhsac.github.io/canon-selphy-cp720/)**
- **[Android Folder Cleaner](https://sinhsac.github.io/android-cleaner/)**
- **[Document to Markdown](https://sinhsac.github.io/document-to-markdown/)**
- **[My Cam Control](https://sinhsac.github.io/my-cam-control/)**

## Adding a Dedicated Guide to Any Repository

1. Add `docs/index.html` and an empty `docs/.nojekyll` in the target repository, referencing:
   - `https://sinhsac.github.io/assets/shared.css`
   - `https://sinhsac.github.io/data/projects.js`
   - `https://sinhsac.github.io/assets/guide-shell.js`
   with `<body data-page="guide" data-current-repo="<repo-name>">`.
2. Enable GitHub Pages on that repository (`Settings → Pages → Branch: main, Folder: /docs`).
3. Flip `hasDedicatedDocs: true` for that repository inside `data/projects.js`.

## License

MIT
