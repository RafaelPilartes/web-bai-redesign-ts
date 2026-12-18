/** Date the facts were read on bancobai.ao. Shown in every concept note. */
export const CONSULTED_ON = '2026-12-18'

export const AUTHOR = 'Rafael Pilartes'

const BASE = 'https://www.bancobai.ao'

/** Official pages each concept section is based on. */
export const OFFICIAL = {
  home: `${BASE}/pt/particulares`,
  enHome: `${BASE}/en`,
  accounts: `${BASE}/pt/particulares/produtos/contas`,
  onlineAccount: `${BASE}/pt/particulares/servicos/abertura-de-conta-online`,
  cards: `${BASE}/pt/particulares/produtos/cartoes`,
  credit: `${BASE}/pt/particulares/produtos/credito`,
  simulator: `${BASE}/pt/particulares/simulador-de-credito`,
  savings: `${BASE}/pt/particulares/produtos/poupanca`,
  insurance: `${BASE}/pt/particulares/produtos/seguros`,
  business: `${BASE}/pt/empresas`,
  businessTransfers: `${BASE}/pt/empresas/servicos/transferencias`,
  directo: `${BASE}/pt/particulares/servicos/internet-banking`,
  directoLogin: 'https://ib.bancobai.ao',
  baiPaga: `${BASE}/pt/particulares/servicos/bai-paga`,
  kwikNews: `${BASE}/pt/institucional/imprensa/noticias/transferencia-kwik`,
  kwikService: `${BASE}/pt/particulares/servicos/servico-kwik`,
  emisKwik:
    'https://emis.co.ao/media/oexcol2y/instrutivo-n-%C2%BA-14-2022-de-14-de-dezembro-de-2022-adesa-o-e-participac-a-o-ao-sistema-de-transfere-ncia-instanta-neas.pdf',
  exchange: `${BASE}/pt/cambios-e-valores`,
  security: `${BASE}/pt/particulares/seguranca-e-fraude`,
  support: `${BASE}/pt/particulares/apoio-ao-cliente/linha-24`,
  complaints: `${BASE}/pt/particulares/apoio-ao-cliente/reclamacoes`,
  faq: `${BASE}/pt/particulares/apoio-ao-cliente/perguntas-frequentes`,
  branches: `${BASE}/pt/pontos`,
  pricing: `${BASE}/pt/precario`,
  terms: `${BASE}/media/4888/termos-e-condic-o-es-45.pdf`,
  termsPage: `${BASE}/pt/particulares/servicos/internet-banking/termos-e-condicoes`,
  privacy: `${BASE}/media/bo4lrkph/politica-de-proteccao-de-dados-pessoais-do-grupo.pdf`,
  cookies: `${BASE}/media/df5a44gh/regras-de-utilizacao-de-cookies.pdf`,
  appStore: 'https://apps.apple.com/us/app/bai-directo/id454984675',
  playStore: 'https://play.google.com/store/apps/details?id=ao.bai.https',
} as const

export const SUPPORT_LINE = '(+244) 924 100 100'
export const SUPPORT_LINE_HREF = 'tel:+244924100100'
