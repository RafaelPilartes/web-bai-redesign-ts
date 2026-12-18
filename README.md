# BAI — conceito não oficial de redesenho

Projecto do **UI Lab**. Mostra o que alguém de UI/UX faria com o site público do Banco BAI (Angola). É só interface, sem backend.

> **Conceito não oficial de redesenho, feito por Rafael Pilartes. Sem ligação ao Banco BAI.**
> Esta faixa está fixa no topo de todas as páginas.

A base de tudo é a auditoria: [`docs/bai-audit.md`](docs/bai-audit.md). Tem o mapa do site, os produtos reais, os problemas de UX e a marca, com o link da fonte em cada facto (consulta de 18-12-2026).

## Regras que o conceito cumpre

- **Faixa fixa e nota por secção.** A faixa de conceito aparece em todas as páginas, incluindo dentro do menu móvel. Cada secção de conteúdo termina com `[Conceito não oficial · informação de bancobai.ao, consultada em 18-12-2026 · ver página oficial]`, que liga à página oficial dessa secção.
- **Nenhuma recolha de dados.** Não há login nem campos de cartão, conta, PIN, telefone ou dados pessoais. Os ecrãs da app são desenhos e não têm `<input>`. O simulador só usa sliders de montante, prazo e taxa de exemplo.
- **Acções reais vão para o modal.** Abrir conta, entrar, pedir cartão e descarregar a app abrem um modal (`<dialog>`) que explica que isto é um conceito e liga ao site oficial.
- **Fora dos motores de busca.** O `index.html` tem `meta robots noindex,nofollow` e o `public/robots.txt` tem `Disallow: /`.
- **Sem logótipo oficial.** "BAI" está escrito em Rubik, com um ponto ciano. Os cartões foram desenhados em canvas por nós, inspirados na cor dos reais, sem copiar a arte.
- **Factos do BAI, texto nosso.** Montantes, prazos e limites são os publicados, reescritos em linguagem mais clara. O que não estava publicado, como taxas de juro, comissões, limites do KWiK e histórico do câmbio, aparece como **exemplo** marcado ou com a indicação "não encontrado".
- **Termos e políticas.** Cada documento tem índice, resumo em linguagem simples e pontos-chave, com link para o PDF oficial. O texto legal não é reproduzido.

## Stack

- Vite 8, React 19, TypeScript 7 e Tailwind 4
- three, @react-three/fiber e drei: cartão 3D
- GSAP com ScrollTrigger, Flip e SplitText, mais `@gsap/react`
- Lenis: scroll suave, ligado ao ticker do GSAP
- react-router 8 (data router): rotas `pt` em `/` e `en` em `/en/…`
- playwright-core, só para os scripts de captura


## Correr

```bash
npm install
npm run dev        # http://127.0.0.1:5194 (5179 e 5186 pertencem aos outros projectos)
npm run build      # tsc -b + vite build
npm run lint       # oxlint (inclui jsx-a11y)
npm run preview    # http://127.0.0.1:5195
```

Parâmetros de URL úteis:
- `?lite` / `?full`: força a versão leve ou a completa.
- `?nointro`: salta a abertura.

## Estrutura

```
src/
├── components/   layout, ui, cards, directo, illustrations, intro
├── constants/    dados do BAI (cartões, produtos, câmbio), URLs oficiais, copy pt/en
├── hooks/        contexts, locale, tier, modal, media queries, Lenis
├── services/     detecção do tier, formatação, crédito, câmbio, armazenamento
├── types/        *.interface.ts e *.type.ts, separados
├── viewmodels/   estado de cada ecrã (cartões, simulador, pagamento, abertura)
├── pages/        uma por rota
└── scene/        cena WebGL do cartão e pintura do cartão em canvas
```

O código está em inglês. O texto da interface está em português de Angola, em `constants/copy/pt.ts`, com o inglês em `en.ts`. O tipo `Copy` obriga as duas línguas a ter as mesmas chaves.

## Marca

| Token | Hex | Origem |
|---|---|---|
| `abyss` | `#000E23` | fundo escuro do site (`#000e23`) |
| `night` | `#001A48` | gradientes do site |
| `navy` | `#002D74` | azul principal do BAI |
| `sky` | `#00A1E0` | ciano do BAI, para acção e foco em fundo escuro |
| `sky-ink` | `#0070A6` | ciano escurecido para texto em branco (AA) |
| `haze` | `#A7B8D6` | secundário em fundo escuro, a partir de `#99ABC7` |
| `amber` | `#FFB547` | só para avisos de conceito e de exemplo |

Tipografia: **Rubik** variável, a mesma do site oficial, com títulos em caixa normal (o site oficial usa maiúsculas) e `tabular-nums` nos valores.

## Destaques

- **Cartão 3D.**
  - Um ambiente de luz roda com o rato, por isso os reflexos deslizam pelo verniz.
  - No início, o cartão dá uma volta completa com o scroll.
  - Ao trocar de cartão, roda sobre si mesmo e a arte muda quando está de perfil.
  - A cor das secções escuras acompanha o cartão escolhido.
- **Abertura.**
  - Só aparece na primeira visita (`localStorage`).
  - "BAI" desenha-se em contorno, preenche-se e o ponto cai no lugar.
  - O progresso por baixo é real: fonte, chunk 3D e evento `load`.
  - Tem botão "Saltar".
- **BAI Directo.** Seis ecrãs redesenhados. Um pagamento da luz avança passo a passo com o scroll (pin) e o próximo toque é marcado com um anel.
- **Ilustrações próprias.**
  - KWiK: envio → EMIS → banco ou carteira, com cronómetro.
  - Burla por SMS: os sinais são sublinhados um a um.
  - Gráfico de câmbio de exemplo.
- **Versão leve.**
  - Entra com `saveData`, 2G, pouca memória ou poucos núcleos, sem WebGL, com `?lite` ou com o interruptor no rodapé.
  - O cartão passa a CSS 3D com a mesma arte e o three.js não é descarregado.
- **`prefers-reduced-motion`.**
  - Sem Lenis, pins nem rotações.
  - Os reveals passam a fades curtos e o fluxo de pagamento ganha botões.

## Fase 1 (feito)

- **Feito:** auditoria, início, particulares (contas, cartões com comparador e cartão 3D, crédito com simulador de exemplo), BAI Directo, transferências instantâneas (KWiK) e abertura.
- **Em esqueleto, com estrutura e factos reais:** empresas, câmbio, segurança, apoio e termos.
- **Capturas e vídeo:** `captures/phase-1/` (`node scripts/capture.mjs`, `node scripts/record-tour.mjs`).
