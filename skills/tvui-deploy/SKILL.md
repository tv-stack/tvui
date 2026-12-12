---
name: tvui-deploy
description: How the docs site and the demo apps are built and published to GitHub Pages (the org's root site at https://tv-stack.github.io/ and the /tvui project site), the one-time owner setup (deploy key, secret, Pages source), and how to add a demo app to the apps gallery. Use when asked to deploy or fix the deploy, change a site URL or base path, publish an app, or add an app to /apps.
---

# Deploy the site and the demo apps

Read `AGENTS.md` first. Everything here runs from the repo root.

## What gets published

One build makes the whole site: `pnpm --filter "website..." build` builds every package the
website depends on, the OTT demo (`apps/ott`) included, then the website, which copies the built
app into `website/dist/apps/ott/preview/` (the `ott-app` hook in `website/astro.config.mjs`).
`BASE_PATH` is the path the site is served at; the app's `vite.config.js` reads the same variable.

| URL                                            | What                                                           |
| ---------------------------------------------- | -------------------------------------------------------------- |
| `https://tv-stack.github.io/`                  | The docs site (`BASE_PATH=""`)                                 |
| `https://tv-stack.github.io/apps`              | The apps gallery (`website/src/apps.ts`)                       |
| `https://tv-stack.github.io/apps/ott`          | The OTT demo's intro page (`website/src/pages/apps/ott.astro`) |
| `https://tv-stack.github.io/apps/ott/preview/` | The OTT demo app itself                                        |
| `https://tv-stack.github.io/tvui/...`          | This repository's own Pages: a redirect to the same root URL   |

`.github/workflows/pages.yml` runs on every push to `main` (and by hand, `workflow_dispatch`):

1. **check**: is the `PAGES_DEPLOY_KEY` secret set? If not, the run shows a notice, skips the root
   site, and step 3 deploys the full site at `/tvui` as before, so the workflow stays green.
2. **root**: builds the site with `BASE_PATH=""` and runs `scripts/publish-site.sh`, which pushes
   `website/dist` (plus `.nojekyll`) as one commit to the `main` branch of `tv-stack/tv-stack.github.io`
   with the deploy key. No CNAME: the site is served at the org's `github.io` address.
3. **project**: deploys this repository's Pages (`/tvui`). Once the root site was published in the
   same run, it deploys `website/scripts/redirect-site.mjs` output instead: an `index.html` and a
   `404.html` that send every `/tvui/<path>?<query>#<hash>` to `https://tv-stack.github.io/<path>?<query>#<hash>`,
   so old links keep working. It never redirects when the root publish failed.

Repository variables can point it elsewhere: `PAGES_ROOT_REPO` (default `tv-stack/tv-stack.github.io`),
`PAGES_ROOT_BRANCH` (default `main`), `PAGES_ROOT_URL` (default `https://tv-stack.github.io`).

Deep links into a demo app (`/apps/ott/preview/title/northern-line`) have no file; Pages serves
`404.html`, whose first script (`website/src/pages/404.astro`) sends them back to the app as
`?route=title/northern-line`, and the app's router opens that screen and puts the URL back.

## One-time owner setup

Agents do not do these steps: they need org owner rights. Until they are done the workflow keeps
deploying the full site at `/tvui`.

1. **Create the repository** `tv-stack/tv-stack.github.io` (public, empty: no README). Its Pages
   site is the org's root, https://tv-stack.github.io/.
2. **Generate a deploy key** on any machine (no passphrase):

   ```bash
   ssh-keygen -t ed25519 -N "" -C "tvui pages deploy" -f tvui_pages_deploy
   ```

   This writes `tvui_pages_deploy` (private) and `tvui_pages_deploy.pub` (public).

3. **Add the public key to the target repository** with write access: in
   `tv-stack/tv-stack.github.io`, Settings > Deploy keys > Add deploy key, title `tvui pages deploy`,
   paste `tvui_pages_deploy.pub`, tick **Allow write access**.
4. **Add the private key to tvui** as a secret: in `tv-stack/tvui`, Settings > Secrets and
   variables > Actions > New repository secret, name `PAGES_DEPLOY_KEY`, paste the whole
   `tvui_pages_deploy` file (from `-----BEGIN OPENSSH PRIVATE KEY-----` to the end line). Then delete
   both key files from the machine.
5. **Publish once**: in `tv-stack/tvui`, Actions > Deploy docs to GitHub Pages > Run workflow
   (branch `main`). The `root` job creates the `main` branch of `tv-stack/tv-stack.github.io`.
6. **Set the Pages source of the target repository**: in `tv-stack/tv-stack.github.io`, Settings >
   Pages > Build and deployment > Source **Deploy from a branch**, branch `main`, folder `/ (root)`.
   After a minute https://tv-stack.github.io/ shows the docs. Leave tvui's own Pages source as
   **GitHub Actions**: it now serves the `/tvui` redirect.

To stop publishing to the root, delete the `PAGES_DEPLOY_KEY` secret: the next run deploys the
full site at `/tvui` again.

## Check a deploy locally

```bash
# The site as the root publish builds it (website/dist)
BASE_PATH= pnpm --filter "website..." build

# The site as the /tvui project build makes it before setup
BASE_PATH=/tvui pnpm --filter "website..." build

# The /tvui redirect site, in any folder
BASE_PATH=/tvui node website/scripts/redirect-site.mjs /tmp/tvui-redirect

# The publish step, against a local bare repository instead of GitHub
git init --bare /tmp/pages.git
scripts/publish-site.sh website/dist /tmp/pages.git main "Deploy test"
```

The website build ends with `node scripts/check-links.mjs`, which models how Pages serves files
(`/x` from `x.html`, `/x/` from `x/index.html`) for whichever `BASE_PATH` it was built with. To try
the pages in a browser, serve `website/dist` under the base path with a server that answers missing
files with `404.html` (as Pages does); `astro preview` does not run the 404 fallback the app's deep
links use.

## Add a demo app to the gallery

1. Add one entry to `DEMO_APPS` in `website/src/apps.ts`: `slug`, `name` and `description` in each
   language, `image` (a 16:9 screenshot at `website/public/apps/<slug>/<file>.jpg`, about 1280 wide,
   JPEG), `tags`, `source`. The gallery at `/apps` (and `/vi/apps`) renders every entry; nothing
   else lists apps.
2. Give it an intro page: `website/src/pages/apps/<slug>.astro` and `website/src/pages/vi/apps/<slug>.astro`
   (copy the OTT pair and `website/src/views/OttIntro.astro`, with its strings in
   `website/src/i18n/locales/{en,vi}.json`), with the `Apps / <name>` breadcrumb and an
   **Open preview** button to `/apps/<slug>/preview/`. Add `/apps/<slug>` to the pages set in
   `website/src/components/Localized.astro`, so docs pages in Vietnamese link the Vietnamese intro.
3. If the app lives in this repository (`apps/<slug>`): make its build base follow `BASE_PATH` as
   `apps/ott/vite.config.js` does (`<BASE_PATH>/apps/<slug>/preview/`), add it to the website's
   `devDependencies` (`"<slug>": "workspace:*"`) so the website build makes it first, copy its `dist`
   in the `ott-app` hook's way in `website/astro.config.mjs`, and, if it has URL routes, extend the
   redirect in `website/src/pages/404.astro` to its preview path.
4. Run `BASE_PATH=/tvui pnpm --filter "website..." build` and `BASE_PATH= pnpm --filter "website..." build`:
   both must end with `Internal links: ... every page loads with and without a trailing slash.`
5. Update this skill and `AGENTS.md` in the same PR if the steps changed.
