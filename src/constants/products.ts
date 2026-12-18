import type { Product, ProductGroup } from '../types/product.interface'

const B = 'https://www.bancobai.ao/pt'

/** Personal accounts on bancobai.ao (consulted 2026-12-18). Wording is ours. */
export const ACCOUNTS: Product[] = [
  {
    id: 'ordem',
    name: { pt: 'Conta à Ordem', en: 'Current Account' },
    summary: {
      pt: 'A conta principal, em kwanzas. Mexe no dinheiro quando quiser e recebe logo o cartão Multicaixa.',
      en: 'The main account, in kwanzas. Move your money any time and get a Multicaixa card straight away.',
    },
    facts: [
      { label: { pt: 'Abrir online', en: 'Open online' }, value: { pt: 'Grátis', en: 'Free' } },
      { label: { pt: 'Abrir ao balcão', en: 'Open in branch' }, value: { pt: 'Kz 40 000 ou equivalente em USD', en: 'Kz 40,000 or USD equivalent' } },
    ],
    source: `${B}/particulares/produtos/contas/conta-a-ordem-bai`,
  },
  {
    id: 'salario',
    name: { pt: 'Conta Salário', en: 'Salary Account' },
    summary: {
      pt: 'Para receber o ordenado. Funciona como uma conta normal e o cartão Multicaixa é gratuito.',
      en: 'To receive your pay. Works like a normal account and the Multicaixa card is free.',
    },
    facts: [{ label: { pt: 'Montante para abrir', en: 'Opening amount' }, value: { pt: 'Isento', en: 'None' } }],
    source: `${B}/particulares/produtos/contas/conta-salario-bai`,
  },
  {
    id: 'pensionista',
    name: { pt: 'Conta Pensionista', en: 'Pensioner Account' },
    summary: {
      pt: 'Para receber a pensão do INSS, de uma caixa ou de um fundo de pensões.',
      en: 'To receive a pension from INSS, a pension fund or scheme.',
    },
    facts: [{ label: { pt: 'Montante para abrir', en: 'Opening amount' }, value: { pt: 'Isento', en: 'None' } }],
    source: `${B}/particulares/produtos/contas/conta-a-ordem-pensionista-bai`,
  },
  {
    id: 'simplificada',
    name: { pt: 'Conta Simplificada BNA', en: 'BNA Simplified Account' },
    summary: {
      pt: 'A primeira conta, com poucos documentos. Abre-se numa agência ou num agente BAI.',
      en: 'A first account with few documents. Opened at a branch or a BAI agent.',
    },
    facts: [
      { label: { pt: 'Para abrir (uso pessoal)', en: 'To open (personal)' }, value: { pt: 'Kz 5 000', en: 'Kz 5,000' } },
      { label: { pt: 'Saldo máximo por dia', en: 'Max balance per day' }, value: { pt: 'Kz 300 000', en: 'Kz 300,000' } },
      { label: { pt: 'Entradas por mês', en: 'Money in per month' }, value: { pt: 'Até Kz 600 000', en: 'Up to Kz 600,000' } },
    ],
    source: `${B}/particulares/produtos/contas/conta-simplificada-bna`,
  },
]

/** Personal credit products on bancobai.ao (consulted 2026-12-18). */
export const CREDITS: Product[] = [
  {
    id: 'pessoal-online',
    name: { pt: 'Crédito Pessoal Online', en: 'Online Personal Loan' },
    summary: {
      pt: 'Pede-se só no BAI Directo, sem ir ao notário. Serve para qualquer finalidade.',
      en: 'Requested only in BAI Directo, with no notary. Use it for anything.',
    },
    facts: [
      { label: { pt: 'Montante', en: 'Amount' }, value: { pt: 'Kz 50 001 a Kz 30 000 000', en: 'Kz 50,001 to Kz 30,000,000' } },
      { label: { pt: 'Prazo', en: 'Term' }, value: { pt: 'Até 60 meses', en: 'Up to 60 months' } },
      { label: { pt: 'Prestação máxima', en: 'Max instalment' }, value: { pt: '35% do salário base', en: '35% of base salary' } },
      { label: { pt: 'Precisa de', en: 'You need' }, value: { pt: 'Conta há 12 meses, 18 a 60 anos, 6 salários seguidos', en: 'Account for 12 months, aged 18–60, 6 salaries in a row' } },
    ],
    source: `${B}/particulares/produtos/credito/credito-pessoal-online-bai-directo`,
  },
  {
    id: 'habitacao',
    name: { pt: 'Crédito Habitação', en: 'Home Loan' },
    summary: {
      pt: 'Para comprar ou construir a casa onde vai morar.',
      en: 'To buy or build the home you will live in.',
    },
    facts: [
      { label: { pt: 'Financia', en: 'Finances' }, value: { pt: 'Até 90% do valor da casa', en: 'Up to 90% of the home value' } },
      { label: { pt: 'Prazo', en: 'Term' }, value: { pt: 'Até 300 meses', en: 'Up to 300 months' } },
      { label: { pt: 'Prestação máxima', en: 'Max instalment' }, value: { pt: '35% do rendimento', en: '35% of income' } },
    ],
    source: `${B}/particulares/produtos/credito/credito-habitacao`,
  },
  {
    id: 'adianta-ja',
    name: { pt: 'Adianta Já', en: 'Adianta Já advance' },
    summary: {
      pt: 'Um adiantamento pequeno, pedido no BAI Directo a qualquer hora, que se paga sozinho.',
      en: 'A small advance, requested in BAI Directo at any hour, that repays itself.',
    },
    facts: [
      { label: { pt: 'Montante', en: 'Amount' }, value: { pt: 'Kz 2 000 a Kz 50 000', en: 'Kz 2,000 to Kz 50,000' } },
      { label: { pt: 'Pagamento', en: 'Repayment' }, value: { pt: 'Automático, 61 dias depois', en: 'Automatic, 61 days later' } },
    ],
    source: `${B}/particulares/produtos/credito/credito-adianta-ja`,
  },
]

export const PERSONAL_MORE: ProductGroup[] = [
  {
    id: 'poupanca',
    title: { pt: 'Poupança', en: 'Savings' },
    items: [
      { name: { pt: 'Depósito a Prazo BAI', en: 'BAI Term Deposit' }, source: `${B}/particulares/produtos/poupanca/deposito-a-prazo-bai` },
      { name: { pt: 'Rendimento Crescente', en: 'Rising Yield' }, source: `${B}/particulares/produtos/poupanca/rendimento-crescente` },
      { name: { pt: 'Depósito a Prazo Directo', en: 'Directo Term Deposit' }, source: `${B}/particulares/produtos/poupanca/deposito-a-prazo-directo` },
      { name: { pt: 'Depósito a Prazo Net7', en: 'Net7 Term Deposit' }, source: `${B}/particulares/produtos/poupanca/deposito-a-prazo-net7` },
      { name: { pt: 'Conta Jovem', en: 'Youth Account' }, source: `${B}/particulares/produtos/poupanca/conta-jovem-bai` },
    ],
  },
  {
    id: 'seguros',
    title: { pt: 'Seguros', en: 'Insurance' },
    items: [
      { name: { pt: 'Automóvel', en: 'Car' }, source: `${B}/particulares/produtos/seguros/seguro-automovel` },
      { name: { pt: 'Saúde para Todos', en: 'Health for All' }, source: `${B}/particulares/produtos/seguros/seguro-bai-saude-para-todos` },
      { name: { pt: 'Multirriscos Habitação', en: 'Home' }, source: `${B}/particulares/produtos/seguros/seguro-multirriscos-habitacao` },
      { name: { pt: 'Viagem', en: 'Travel' }, source: `${B}/particulares/produtos/seguros/seguro-de-viagem` },
      { name: { pt: 'Vida', en: 'Life' }, source: `${B}/particulares/produtos/seguros/seguro-de-vida` },
    ],
  },
]

/** Business offer on bancobai.ao/pt/empresas (consulted 2026-12-18), grouped by need. */
export const BUSINESS: ProductGroup[] = [
  {
    id: 'contas',
    title: { pt: 'Contas', en: 'Accounts' },
    items: [
      { name: { pt: 'Conta à Ordem Pessoa Colectiva', en: 'Company Current Account' }, source: `${B}/empresas/produtos/contas/conta-a-ordem-bai-pessoa-colectiva` },
      { name: { pt: 'Conta TPA+ (rende juros ao mês)', en: 'TPA+ Account (monthly interest)' }, source: `${B}/empresas/produtos/contas/conta-tpaplus` },
      { name: { pt: 'Conta Escrow', en: 'Escrow Account' }, source: `${B}/empresas/produtos/contas/conta-escrow` },
      { name: { pt: 'Conta Fiduciária', en: 'Fiduciary Account' }, source: `${B}/empresas/produtos/contas/conta-fiducia-ria-pessoa-colectiva` },
    ],
  },
  {
    id: 'credito',
    title: { pt: 'Financiamento', en: 'Financing' },
    items: [
      { name: { pt: 'Modernização e Expansão', en: 'Modernisation and Expansion' }, source: `${B}/empresas/produtos/credito/credito-bai-modernizacao-e-expansao` },
      { name: { pt: 'Crescer Mulher (51%+ capital feminino)', en: 'Crescer Mulher (51%+ women-owned)' }, source: `${B}/empresas/produtos/credito/credito-crescer-mulher` },
      { name: { pt: 'Factoring e Confirming', en: 'Factoring and Confirming' }, source: `${B}/empresas/produtos/credito/adiantamento-de-liquidez-factoring-e-confirming` },
      { name: { pt: 'Conta Corrente Caucionada', en: 'Secured Overdraft' }, source: `${B}/empresas/produtos/credito/conta-corrente-caucionada-bai` },
      { name: { pt: 'Eco Futuro', en: 'Eco Futuro' }, source: `${B}/empresas/produtos/credito/credito-eco-futuro` },
    ],
  },
  {
    id: 'receber',
    title: { pt: 'Receber e pagar', en: 'Get paid and pay' },
    items: [
      { name: { pt: 'TPA, terminal de pagamento', en: 'POS terminal (TPA)' }, source: `${B}/empresas/servicos/tpa-terminal-de-pagamento-automatico` },
      { name: { pt: 'Serviços de pagamentos', en: 'Payment services' }, source: `${B}/empresas/servicos/servicos-de-pagamentos` },
      { name: { pt: 'Cobranças', en: 'Collections' }, source: `${B}/empresas/servicos/servico-de-cobrancas-bai` },
      { name: { pt: 'Transferências e envio de divisas', en: 'Transfers and foreign payments' }, source: `${B}/empresas/servicos/transferencias` },
      { name: { pt: 'Recolha e entrega de valores', en: 'Cash collection and delivery' }, source: `${B}/empresas/servicos/recolha-e-entrega-de-valores` },
    ],
  },
  {
    id: 'cartoes',
    title: { pt: 'Cartões de empresa', en: 'Company cards' },
    items: [
      { name: { pt: 'Crédito BAI Business', en: 'BAI Business Credit' }, source: `${B}/empresas/produtos/cartoes/cartao-credito-bai-business` },
      { name: { pt: 'Mastercard Corporativo', en: 'Corporate Mastercard' }, source: `${B}/empresas/produtos/cartoes/cartao-mastercard-corporativo` },
      { name: { pt: 'FLEX Combustível', en: 'FLEX Fuel' }, source: `${B}/empresas/produtos/cartoes/cartao-flex` },
    ],
  },
]
