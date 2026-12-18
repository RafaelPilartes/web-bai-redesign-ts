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
- **Sem logótipo oficial.** "BAI" está escrito em Rubik, com um ponto ciano.
- **Cartões com as cores reais.** Os cartões são desenhados em canvas por nós. As cores foram medidas na imagem oficial de cada página de cartão e o acabamento acompanha o do real (brilhante, mate, metalizado ou nacarado). A cor que a página assume é o tom mais escuro de cada cartão. As fontes estão em `docs/bai-audit.md` §5.1 e em `look.sourceImage` (`src/constants/cards.ts`). A arte não é copiada.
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

- **Hero com pessoas e produto.**
  - Quatro retratos com o mesmo tratamento, o telemóvel inclinado a correr a transferência KWiK e o cartão 3D a seguir o rato.
  - Luz de fundo em azul da marca. Funciona a 390 px.
- **Cartão 3D.**
  - Um ambiente de luz roda com o rato, por isso os reflexos deslizam pelo verniz.
  - Na vitrine dos cartões, o cartão vira com o scroll. Ao trocar de cartão, roda sobre si mesmo e os detalhes entram pelo lado dele.
  - **A cor do cartão escolhido só muda a secção onde o cartão está** (início e Particulares). Não há tema global. O resto do site usa só os azuis da marca e neutros.
- **Divisor débito/crédito.** Arrasta-se (ou usam-se as setas). É um `role=slider` com `aria-valuetext` e dá uma varredura de aviso da primeira vez que aparece.
- **Faixas laterais.** Serviços antes da vitrine, e câmbio com bandeiras antes das taxas. Andam com o scroll.
- **Abertura.**
  - Aparece em cada carregamento completo da página, incluindo ao recarregar. Nas navegações internas não aparece, porque vive no layout, que se mantém montado.
  - "BAI" desenha-se em contorno, preenche-se e o ponto cai no lugar.
  - O progresso por baixo é real: fonte, chunk 3D e evento `load`.
  - Tem botão "Saltar".
- **BAI Directo.**
  - Telemóvel genérico em CSS: proporção 19,5:9, aro metálico, ilha com lente, botões laterais, reflexo no vidro e sombra em camadas.
  - Sete ecrãs em HTML/SVG para uma transferência KWiK. Seguem a estrutura da app real (faixa azul, folha branca, anel de passos):
    1. início;
    2. tipo de transferência;
    3. beneficiário;
    4. valor escrito no teclado;
    5. revisão;
    6. folha de biometria;
    7. sucesso com visto animado.
  - Transições push nativas: o novo ecrã entra por cima e o anterior recua e escurece.
- **Câmbio.** Bandeiras flag-icons (MIT) e conversor indicativo:
  - de estrangeira para kwanza usa a taxa de compra; de kwanza para estrangeira usa a de venda;
  - a troca de moedas é animada;
  - tem gráfico de exemplo por moeda, com separadores.
- **Ilustrações próprias animadas** (só tocam quando estão no ecrã):
  - a transferência a voar entre dois telemóveis;
  - a rede Multicaixa e ATM com levantamento sem cartão;
  - o cadeado;
  - a cena das empresas;
  - a burla por SMS.
- **Fotografias.** Unsplash, todas com o mesmo tratamento de cor e grão. Ver `CREDITS.md`. Nenhuma é do site do BAI.
- **Cabeçalho.**
  - Em desktop mostra Particulares, Empresas, BAI Directo, Câmbio e Apoio. Os links que não cabem vão para "Mais" (priority+).
  - Os submenus têm pré-visualização e o link activo fica marcado.
  - No telemóvel há o menu completo.
- **Versão leve.**
  - Entra com `saveData`, 2G, pouca memória ou poucos núcleos, sem WebGL, com `?lite` ou com o interruptor no rodapé.
  - O cartão passa a CSS 3D com a mesma arte e o three.js não é descarregado.
- **`prefers-reduced-motion`.**
  - Sem Lenis, pins nem rotações.
  - Os reveals passam a fades curtos e o fluxo da app ganha botões.

## Fase 1 (feito)

- **Feito:** auditoria, início, particulares (com poupança descrita) (contas, cartões com comparador e cartão 3D, crédito com simulador de exemplo), BAI Directo, transferências instantâneas (KWiK) e abertura.
- **Também com conteúdo:** empresas, câmbio (conversor), segurança (glossário, biometria) e apoio (canais e prazos de reclamação).
- **Em esqueleto, com estrutura e factos reais:** termos.
- **Capturas e vídeo:** `captures/phase-1/` (`node scripts/capture.mjs`, `node scripts/record-tour.mjs`).
