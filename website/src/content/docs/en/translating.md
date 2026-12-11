---
title: Translating the docs
description: Where the site's strings and pages live, and how to translate them or add a language.
group: Guide
order: 4
---

The site is in English and Vietnamese. English lives at the unprefixed URLs (`/docs/getting-started`) and every other language under its own prefix (`/vi/docs/getting-started`). Each language is built into its own static pages, so they work without JavaScript and search engines index them.

## Where things live

| What | Where |
| --- | --- |
| Interface strings (navigation, buttons, tooltips, the home page, the 404 page, the footer) | `website/src/i18n/locales/<lang>.json`, read with i18next at build time and in the browser. |
| Docs pages | `website/src/content/docs/<lang>/`, one Markdown file per page per language, at the same path as the English page. |
| The list of languages | `LOCALES` in `website/src/i18n/index.ts`, `i18n.locales` in `website/astro.config.mjs` and `LOCALES` in `website/scripts/check-links.mjs`. |
| Routes | `website/src/pages/` for English, `website/src/pages/<lang>/` for each other language. |

## Translating a page

Copy the English file to the same path under your language (`en/base/button.md` to `vi/base/button.md`) and translate the text. Keep `group`, `order` and `status` as they are in English. Leave code, API names, prop names and package names in English, and do not translate code examples.

Write links as in the English page (`/base/button`): on a translated page they point at the same language. A link to a heading uses that heading's anchor on the translated page, which comes from the translated heading text.

A page that has no translation yet is built from the English text, with a notice at the top, so nothing breaks when an English page lands first.

## Checks

The website build runs three checks:

- `scripts/check-translations.mjs` **warns** for every English page with no translation (it is shown in English meanwhile) and **fails** when a translated page has no English page, or a different `group`, `order` or `status`. `pnpm --filter website check:translations` fails on missing pages too.
- `scripts/check-links.mjs` fails on a broken link or anchor, and on a link that leaves a language's pages.
- `scripts/format-docs.mjs --check` fails on unformatted code examples in any language.

## Adding a language

1. Add `website/src/i18n/locales/<lang>.json` with every key of `en.json`, and register it in `resources` and `LOCALES` in `website/src/i18n/index.ts`.
2. Add the language to `i18n.locales` in `website/astro.config.mjs` and to `LOCALES` in `website/scripts/check-links.mjs`.
3. Copy `website/src/pages/vi/` to `website/src/pages/<lang>/` and change the language in the two route files.
4. Translate the pages into `website/src/content/docs/<lang>/`.

The language switcher, `hreflang` links and the browser language detection pick the new language up from `LOCALES`.
