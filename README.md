# BAI: unofficial redesign concept

> **This is an unofficial redesign concept made by Rafael Pilartes as a UI exercise. It has no connection to, and is not endorsed by, Banco Angolano de Investimentos (Banco BAI).** "BAI", "BAI Directo", "Multicaixa", "KWiK", the card names and every other brand or product name belong to their respective owners. Nothing here is a real banking service: there is no login, no form that collects account, card or personal data, and every "real" action opens a notice pointing to the official site, [bancobai.ao](https://www.bancobai.ao).

Live concept: **https://bai-concept-rafaelpilartes.vercel.app** · noindex, nofollow

![Home hero, desktop](docs/screenshots/desktop-home-hero.jpg)

| | |
|---|---|
| ![Cards showcase](docs/screenshots/desktop-home-cards.jpg) | ![Debit vs credit divider](docs/screenshots/desktop-home-divider.jpg) |
| ![BAI Directo flow](docs/screenshots/desktop-bai-directo.jpg) | ![Exchange with converter](docs/screenshots/desktop-cambio.jpg) |
| ![KWiK scene](docs/screenshots/desktop-home-kwik.jpg) | ![Security](docs/screenshots/desktop-seguranca.jpg) |

<p>
  <img src="docs/screenshots/mobile-home-hero.jpg" width="190" alt="Home hero at 390 px">
  <img src="docs/screenshots/mobile-home-cards.jpg" width="190" alt="Cards at 390 px">
  <img src="docs/screenshots/mobile-bai-directo.jpg" width="190" alt="BAI Directo at 390 px">
  <img src="docs/screenshots/mobile-cambio.jpg" width="190" alt="Exchange at 390 px">
</p>

All screenshots are real page loads, taken after the opening sequence and the entrance animations (`node scripts/screenshots.mjs`).

## What it is

A redesign of the public website of an Angolan bank, interface only, in Portuguese (pt-AO) with an English version under `/en`. Every product fact, number and rate comes from bancobai.ao as consulted on 18-12-2026, rewritten in plainer language. Each section ends with a note linking to the official page it came from. Where the official site publishes nothing (KWiK limits, rate history), the concept says so instead of inventing it.

Highlights:

- **People-and-product hero.** Four graded portraits, a tilted phone that plays a KWiK transfer on its own, and a 3D card that follows the pointer, backlit in brand blue.
- **3D card (three.js / React Three Fiber).** Light formers rotate with the pointer so reflections slide over the finish. The card flips on scroll and spins when you pick another one. The seven card designs are painted on canvas using the real cards' colours (sources in the audit); none uses BAI artwork.
- **Card colour scoped to its section.** Picking a card tints only the section the card is in. The rest of the site stays in brand blues and neutrals.
- **BAI Directo, redesigned.** Seven HTML/SVG screens of one KWiK transfer, with native push transitions, following the real app's structure:
  1. home;
  2. transfer type;
  3. payee;
  4. amount typed on the keypad;
  5. review;
  6. biometric sheet;
  7. animated success.
- **Debit vs credit divider.** A draggable split (ARIA slider, keyboard support).
- **Exchange.** Real published rates with flags and an example trend chart, clearly labelled as example data. The indicative converter uses the buy rate for foreign to kwanza and the sell rate for kwanza to foreign, with an animated swap.
- **Own animated illustrations:**
  - a transfer flying between two phones;
  - the Multicaixa/ATM network with cardless withdrawal;
  - a padlock;
  - a small-business scene;
  - a scam SMS dissected.
- **Header with priority+ navigation**, submenus with previews, an active state and a full menu on mobile.
- **Opening sequence** on every full page load (not on in-app navigation), with real progress (font, 3D chunk, `load` event) and a skip button.
- **Lite mode and reduced motion.** Weak devices (`saveData`, 2G, low memory, no WebGL) or `?lite` get a CSS 3D card and never download three.js. `prefers-reduced-motion` removes smooth scroll, pins and spins.

## Stack

| | |
|---|---|
| Build | Vite 8, TypeScript 7 |
| UI | React 19, React Router 8, Tailwind CSS 4 |
| 3D | three.js, @react-three/fiber, @react-three/drei (lazy chunk) |
| Motion | GSAP 3 (ScrollTrigger, Flip, SplitText), Lenis, View Transitions |
| Type | Rubik Variable (same family as the official site) |
| Flags | flag-icons (SVG) |
| Tooling | oxlint, playwright-core (screenshots) |

## Run it locally

Requires Node 22+ (developed on Node 24).

```bash
npm install
npm run dev        # http://localhost:5194
npm run build      # typecheck + production build into dist/
npm run preview    # serve dist/ on http://localhost:5195
npm run lint
```

Useful query flags: `?nointro` skips the opening, `?lite` forces lite mode.

Screenshots (with `npm run preview` running and Chrome installed): `node scripts/screenshots.mjs`.

## Folder structure

```
src/
  components/   UI by area: cards, directo (phone + app screens), exchange, home,
                illustrations, intro, layout (header, footer, strip, modal), ui
  constants/    content and data: cards, products, rates, routes, official links,
                copy/pt.ts and copy/en.ts (all interface text)
  hooks/        contexts, locale, media queries, device tier
  pages/        one file per route
  scene/        three.js card scene and the canvas card painter
  services/     pure logic: formatting, exchange conversion, intro gate, preload
  types/        types and interfaces, in separate files
  viewmodels/   state for pages and widgets (cards, converter, flow, intro)
  styles/       Tailwind theme tokens and global CSS
public/         photos (graded WebP), favicon, robots.txt
docs/           audit, architecture, ADRs, screenshots
scripts/        screenshot and capture scripts
```

More in [docs/architecture.md](docs/architecture.md) and the [ADRs](docs/adr/).

## Main decisions

- **Two doors instead of eight segments.** Personal and Business, with shared services (BAI Directo, transfers, exchange, security, help) outside the segments. ([ADR 0002](docs/adr/0002-information-architecture.md))
- **Facts only from the official site, rewritten, with the source under every section.** Missing facts are stated as missing. ([ADR 0003](docs/adr/0003-content-and-sources.md))
- **No login and no personal-data fields.** Real actions open a concept notice with a link to the official site. ([ADR 0004](docs/adr/0004-no-real-banking.md))
- **3D as progressive enhancement.** A lazy WebGL chunk on capable devices, a CSS card everywhere else. ([ADR 0005](docs/adr/0005-3d-and-lite-mode.md))
- **Card colour scoped to the card section**, no global theme. ([ADR 0006](docs/adr/0006-scoped-card-colour.md))
- **Not indexed.** `noindex, nofollow` in a meta tag, in `robots.txt` and as an `X-Robots-Tag` header. ([ADR 0004](docs/adr/0004-no-real-banking.md))

## Audit summary

The full audit, in Portuguese, is in [docs/bai-audit.md](docs/bai-audit.md). Main problems found on the current site (18-12-2026), and what the concept does about them:

| Current site | In the concept |
|---|---|
| Eight segments in the top bar repeat the same catalogue; KWiK alone appears in four | Two doors plus shared services |
| The home hero is an 8-slide carousel that opens with "Price list" and two press notices | One message, with people, the app and the card |
| Card categories mix types with products ("kamba", "cartões"); the comparator compares empty fields | Filter by debit / credit / prepaid; a comparator with what BAI actually publishes |
| The KWiK page redirects to an external site under maintenance; the transfers FAQ only covers a foreign-exchange levy | A transfers page that explains KWiK step by step, with its own animation |
| The Kamba FAQ contains internal instructions for staff | Questions rewritten from the customer's side |
| Lost-card numbers differ between pages; prices nearly always point to a PDF | Each card shows its own line; missing prices are said to be missing |
| Terms mention Internet Explorer, Netscape and SSL 3.0, and give the phone code +224 instead of +244 | Plain-language summary per document, with a link to the official PDF |
| Cookie banner and chat widget overlap; nine `<h1>` on the home page; no skip link | One `<h1>` per page, landmarks, a skip link, nothing fixed except the concept strip |
| Around 4.7 MB of JavaScript per page; the security page weighs 28.9 MB and takes 26.7 s to load | No third-party widgets; the 3D chunk loads separately, and only on capable devices |

## Rules this concept follows

- A fixed strip on every page: "Conceito não oficial de redesenho, feito por Rafael Pilartes. Sem ligação ao Banco BAI."
- Every content section ends with "[Conceito não oficial · informação de bancobai.ao, consultada em <date>]", linking to the official page.
- No BAI logo file: the name is set in the project typeface. Cards are drawn for this concept.
- No photos from the BAI site. Free-licence photos only (see [CREDITS.md](CREDITS.md)), and no identifiable minors.

## Licence

The **code** is MIT licensed, see [LICENSE](LICENSE). The licence does **not** cover the BAI name, brands, product names or any third-party content. Photos, font and flags keep their own licences, listed in [CREDITS.md](CREDITS.md).

---

## Resumo em português

**Conceito não oficial de redesenho do site público do Banco BAI, feito por Rafael Pilartes como exercício de UI. Sem ligação ao Banco BAI.** As marcas e os nomes pertencem aos respectivos donos. Não há login, nem campos de dados pessoais, nem serviços reais: as acções reais abrem um aviso com link para o site oficial.

- **O que tem:**
  - hero com pessoas, o telemóvel do BAI Directo redesenhado e o cartão 3D;
  - sete cartões com as cores dos cartões reais;
  - a app numa transferência KWiK em sete ecrãs;
  - divisor débito/crédito;
  - câmbio com bandeiras, conversor e gráfico de exemplo;
  - ilustrações próprias animadas;
  - versão leve e respeito por `prefers-reduced-motion`.
- **De onde vêm os factos:** de bancobai.ao, consultado a 18-12-2026, reescritos em linguagem simples. Cada secção tem a nota com o link oficial. O que o site não publica está dito como não encontrado.
- **A auditoria completa** está em [docs/bai-audit.md](docs/bai-audit.md). Os problemas principais são:
  - oito segmentos que repetem o catálogo;
  - um carrossel de comunicados no topo;
  - categorias de cartões confusas;
  - a página KWiK partida;
  - FAQ com texto interno;
  - termos desactualizados;
  - páginas muito pesadas (a de segurança tem 28,9 MB).
- **Correr:** `npm install` e depois `npm run dev`, que abre em http://localhost:5194.
- **Licença:** MIT só para o código. Não cobre o nome nem a marca BAI.
