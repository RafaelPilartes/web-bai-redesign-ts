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
      { name: { pt: 'Depósito a Prazo BAI', en: 'BAI Term Deposit' }, source: `${B}/particulares/produtos/poupanca/deposito-a-prazo-bai`, note: { pt: 'Rende juros sobre um valor que fica parado até ao fim do prazo.', en: 'Earns interest on money that stays put until the term ends.' } },
      { name: { pt: 'Rendimento Crescente', en: 'Rising Yield' }, source: `${B}/particulares/produtos/poupanca/rendimento-crescente`, note: { pt: 'A taxa sobe ao longo do prazo: quanto mais tempo, mais rende.', en: 'The rate rises over the term: the longer you keep it, the more it earns.' } },
      { name: { pt: 'Depósito a Prazo Directo', en: 'Directo Term Deposit' }, source: `${B}/particulares/produtos/poupanca/deposito-a-prazo-directo`, note: { pt: 'Abre-se no BAI Directo, sem ir ao balcão.', en: 'Opened in BAI Directo, without going to a branch.' } },
      { name: { pt: 'Depósito a Prazo Net7', en: 'Net7 Term Deposit' }, source: `${B}/particulares/produtos/poupanca/deposito-a-prazo-net7`, note: { pt: 'Um depósito de 7 dias, feito no BAI Directo.', en: 'A 7-day deposit, made in BAI Directo.' } },
      { name: { pt: 'Conta Jovem', en: 'Youth Account' }, source: `${B}/particulares/produtos/poupanca/conta-jovem-bai`, note: { pt: 'Para ir juntando para os planos futuros dos filhos.', en: 'For saving up towards your children’s future plans.' } },
      { name: { pt: 'Depósito a Prazo Super BAI', en: 'Super BAI Term Deposit' }, source: `${B}/particulares/produtos/poupanca`, note: { pt: 'Listado pelo BAI. A página não publica taxas.', en: 'Listed by BAI. The page publishes no rates.' } },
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
      { name: { pt: 'Conta à Ordem Pessoa Colectiva', en: 'Company Current Account' }, source: `${B}/empresas/produtos/contas/conta-a-ordem-bai-pessoa-colectiva`, note: { pt: 'A conta do dia-a-dia da empresa.', en: 'The company’s everyday account.' } },
      { name: { pt: 'Conta TPA+', en: 'TPA+ Account' }, source: `${B}/empresas/produtos/contas/conta-tpaplus`, note: { pt: 'Em kwanzas, para quem usa TPA do BAI. Rende juros todos os meses, conforme o saldo.', en: 'In kwanzas, for businesses with a BAI POS. Pays interest monthly, based on the balance.' } },
      { name: { pt: 'Conta Escrow', en: 'Escrow Account' }, source: `${B}/empresas/produtos/contas/conta-escrow` },
      { name: { pt: 'Conta Fiduciária', en: 'Fiduciary Account' }, source: `${B}/empresas/produtos/contas/conta-fiducia-ria-pessoa-colectiva` },
      { name: { pt: 'Depósito a Prazo Flash', en: 'Flash Term Deposit' }, source: `${B}/empresas`, note: { pt: 'Rende ao fim de 48 horas.', en: 'Earns after 48 hours.' } },
    ],
  },
  {
    id: 'credito',
    title: { pt: 'Financiamento', en: 'Financing' },
    items: [
      { name: { pt: 'Modernização e Expansão', en: 'Modernisation and Expansion' }, source: `${B}/empresas/produtos/credito/credito-bai-modernizacao-e-expansao`, note: { pt: 'Para investir no crescimento da empresa.', en: 'To invest in growing the business.' } },
      { name: { pt: 'Crescer Mulher', en: 'Crescer Mulher' }, source: `${B}/empresas/produtos/credito/credito-crescer-mulher`, note: { pt: 'Para micro, pequenas e médias empresas com pelo menos 51% de capital feminino.', en: 'For micro, small and medium companies at least 51% owned by women.' } },
      { name: { pt: 'Factoring e Confirming', en: 'Factoring and Confirming' }, source: `${B}/empresas/produtos/credito/adiantamento-de-liquidez-factoring-e-confirming`, note: { pt: 'Receba já o valor das facturas, em vez de esperar pelo cliente.', en: 'Get invoice amounts now instead of waiting for the customer.' } },
      { name: { pt: 'PAC Express Mais', en: 'PAC Express Mais' }, source: `${B}/empresas`, note: { pt: 'Crédito à tesouraria e ao investimento, ao abrigo do Aviso 10/2024 do BNA.', en: 'Working capital and investment credit under BNA Notice 10/2024.' } },
      { name: { pt: 'Facilidade de Tesouraria', en: 'Treasury Facility' }, source: `${B}/empresas`, note: { pt: 'Pensada para importadores.', en: 'Designed for importers.' } },
      { name: { pt: 'Conta Corrente Caucionada', en: 'Secured Overdraft' }, source: `${B}/empresas/produtos/credito/conta-corrente-caucionada-bai` },
      { name: { pt: 'Crédito BAI Concessionária', en: 'BAI Concession Credit' }, source: `${B}/empresas`, note: { pt: 'Para concessionárias da Sonangol.', en: 'For Sonangol concession holders.' } },
      { name: { pt: 'Crédito Seguro Empresa', en: 'Company Insured Credit' }, source: `${B}/empresas`, note: { pt: 'Para a agricultura.', en: 'For agriculture.' } },
      { name: { pt: 'Eco Futuro', en: 'Eco Futuro' }, source: `${B}/empresas/produtos/credito/credito-eco-futuro` },
      { name: { pt: 'Garantias Bancárias', en: 'Bank Guarantees' }, source: `${B}/empresas` },
    ],
  },
  {
    id: 'receber',
    title: { pt: 'Receber e pagar', en: 'Get paid and pay' },
    items: [
      { name: { pt: 'TPA, terminal de pagamento', en: 'POS terminal (TPA)' }, source: `${B}/empresas/servicos/tpa-terminal-de-pagamento-automatico`, note: { pt: 'Receba com cartão na loja.', en: 'Take card payments in store.' } },
      { name: { pt: 'TPO, terminal de pagamento online', en: 'Online payment terminal (TPO)' }, source: `${B}/empresas`, note: { pt: 'Receba com cartão na loja online.', en: 'Take card payments online.' } },
      { name: { pt: 'Serviços de pagamentos', en: 'Payment services' }, source: `${B}/empresas/servicos/servicos-de-pagamentos`, note: { pt: 'Impostos, pagamentos por referência e em massa.', en: 'Taxes, payments by reference and bulk payments.' } },
      { name: { pt: 'Cobranças', en: 'Collections' }, source: `${B}/empresas/servicos/servico-de-cobrancas-bai` },
      { name: { pt: 'Transferências e envio de divisas', en: 'Transfers and foreign payments' }, source: `${B}/empresas/servicos/transferencias` },
      { name: { pt: 'Recolha e entrega de valores', en: 'Cash collection and delivery' }, source: `${B}/empresas/servicos/recolha-e-entrega-de-valores` },
    ],
  },
  {
    id: 'cartoes',
    title: { pt: 'Cartões de empresa', en: 'Company cards' },
    items: [
      { name: { pt: 'Crédito BAI Business', en: 'BAI Business Credit' }, source: `${B}/empresas/produtos/cartoes/cartao-credito-bai-business`, note: { pt: 'Para bens e serviços em Angola e no exterior.', en: 'For goods and services in Angola and abroad.' } },
      { name: { pt: 'Mastercard Corporativo', en: 'Corporate Mastercard' }, source: `${B}/empresas/produtos/cartoes/cartao-mastercard-corporativo` },
      { name: { pt: 'Crédito Multicaixa Corporativo', en: 'Corporate Multicaixa Credit' }, source: `${B}/empresas` },
      { name: { pt: 'FLEX Combustível', en: 'FLEX Fuel' }, source: `${B}/empresas/produtos/cartoes/cartao-flex` },
    ],
  },
]
