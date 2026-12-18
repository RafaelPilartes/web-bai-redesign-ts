import type { Card } from '../types/card.interface'

const PRICING = { pt: 'No preçário em vigor', en: 'In the current price list' }

/**
 * Personal cards listed on bancobai.ao (consulted 2026-12-18).
 * Facts come from each card page; wording is ours. Looks are our own designs,
 * inspired by the colour of the real cards, never a copy of their artwork.
 */
export const CARDS: Card[] = [
  {
    id: 'multicaixa',
    kind: 'debit',
    name: { pt: 'Débito Multicaixa', en: 'Multicaixa Debit' },
    pitch: {
      pt: 'O cartão do dia-a-dia. Paga e levanta em qualquer terminal Multicaixa do país.',
      en: 'The everyday card. Pay and withdraw at any Multicaixa terminal in the country.',
    },
    network: { pt: 'Multicaixa', en: 'Multicaixa' },
    where: { pt: 'Angola', en: 'Angola' },
    facts: [
      { label: { pt: 'Adesão', en: 'Joining fee' }, value: { pt: 'Sem custo', en: 'Free' } },
      {
        label: { pt: 'Serviços', en: 'Services' },
        value: { pt: 'Água, luz, telefone, TV e recargas', en: 'Water, power, phone, TV and top-ups' },
      },
      { label: { pt: 'Extra', en: 'Extra' }, value: { pt: 'Levantamento sem cartão', en: 'Cardless withdrawal' } },
      { label: { pt: 'Comissões', en: 'Fees' }, value: PRICING },
    ],
    lossLine: '(+244) 222 641 849',
    look: { from: '#FF7A1A', to: '#C81E1E', ink: '#FFF1E2', accent: '#FFB066', pattern: 'rays', pageTint: '#2A0B05' },
    faceLabel: 'Multicaixa',
    source: 'https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-debito-multicaixa',
  },
  {
    id: 'multimarca',
    kind: 'debit',
    name: { pt: 'Débito Multimarca Mastercard', en: 'Multimarca Mastercard Debit' },
    pitch: {
      pt: 'Um só cartão de débito: Multicaixa cá dentro, Mastercard lá fora. Também em versão digital.',
      en: 'One debit card: Multicaixa at home, Mastercard abroad. Also comes as a digital card.',
    },
    network: { pt: 'Multicaixa + Mastercard', en: 'Multicaixa + Mastercard' },
    where: { pt: 'Angola e estrangeiro', en: 'Angola and abroad' },
    facts: [
      { label: { pt: 'Formato', en: 'Format' }, value: { pt: 'Físico e digital', en: 'Physical and digital' } },
      { label: { pt: 'Sem contacto', en: 'Contactless' }, value: { pt: 'Sim', en: 'Yes' } },
      {
        label: { pt: 'Compras online', en: 'Online shopping' },
        value: { pt: 'Nacionais e internacionais', en: 'Local and international' },
      },
      { label: { pt: 'Comissões', en: 'Fees' }, value: PRICING },
    ],
    lossLine: '(+244) 924 100 100',
    look: { from: '#FF6A3D', to: '#7A1650', ink: '#FFE6EE', accent: '#FF8F70', pattern: 'waves', pageTint: '#22071A' },
    faceLabel: 'Mastercard',
    source: 'https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-de-debito-multimarca-mastercard',
  },
  {
    id: 'kamba',
    kind: 'prepaid',
    name: { pt: 'Kamba Visa Pré-Pago', en: 'Kamba Visa Prepaid' },
    pitch: {
      pt: 'Carrega e gasta só o que carregou. Bom para viajar ou para quem tem família lá fora.',
      en: 'Load it and spend only what you loaded. Good for travel or family abroad.',
    },
    network: { pt: 'Visa', en: 'Visa' },
    where: { pt: 'Angola e estrangeiro', en: 'Angola and abroad' },
    facts: [
      { label: { pt: 'Juros', en: 'Interest' }, value: { pt: 'Não tem', en: 'None' } },
      {
        label: { pt: 'Levantamentos', en: 'Withdrawals' },
        value: { pt: 'Até ao equivalente a 1 000 USD por mês', en: 'Up to the equivalent of USD 1,000 a month' },
      },
      {
        label: { pt: 'Carregamento', en: 'Top-up' },
        value: { pt: 'Pelo BAI Directo, em kwanzas', en: 'Through BAI Directo, in kwanzas' },
      },
      {
        label: { pt: 'Cartões por titular', en: 'Cards per holder' },
        value: { pt: 'Até 5, para a família', en: 'Up to 5, for family' },
      },
      { label: { pt: 'Validade', en: 'Valid for' }, value: { pt: '4 anos', en: '4 years' } },
    ],
    lossLine: '(+244) 222 641 849',
    look: { from: '#1A1A1A', to: '#2E2614', ink: '#D9B25F', accent: '#E6BC62', pattern: 'weave', pageTint: '#14100A' },
    faceLabel: 'Visa',
    source: 'https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-kamba',
  },
  {
    id: 'credito-multicaixa',
    kind: 'credit',
    name: { pt: 'Crédito Multicaixa', en: 'Multicaixa Credit' },
    pitch: {
      pt: 'Compre agora e pague depois, de uma vez ou em prestações, dentro de Angola.',
      en: 'Buy now and pay later, in full or in instalments, within Angola.',
    },
    network: { pt: 'Multicaixa', en: 'Multicaixa' },
    where: { pt: 'Angola', en: 'Angola' },
    facts: [
      {
        label: { pt: 'Limite', en: 'Limit' },
        value: { pt: 'O plafond que o banco lhe atribuir', en: 'The credit line the bank gives you' },
      },
      { label: { pt: 'Pagamento', en: 'Repayment' }, value: { pt: 'Total ou em prestações', en: 'In full or in instalments' } },
      { label: { pt: 'Dinheiro', en: 'Cash' }, value: { pt: 'Levantamentos em ATM em Angola', en: 'ATM withdrawals in Angola' } },
      { label: { pt: 'Comissões', en: 'Fees' }, value: PRICING },
    ],
    lossLine: '(+244) 222 641 849',
    look: { from: '#10201B', to: '#3B1014', ink: '#EADBCB', accent: '#E5484D', pattern: 'arc', pageTint: '#120A0B' },
    faceLabel: 'Multicaixa',
    source: 'https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-credito-multicaixa',
  },
  {
    id: 'classic',
    kind: 'credit',
    name: { pt: 'Crédito BAI Classic', en: 'BAI Classic Credit' },
    pitch: {
      pt: 'Cartão de crédito Visa para usar cá e lá fora. Paga 30 dias depois da compra.',
      en: 'A Visa credit card for home and abroad. You pay 30 days after you buy.',
    },
    network: { pt: 'Visa', en: 'Visa' },
    where: { pt: 'Angola e estrangeiro', en: 'Angola and abroad' },
    facts: [
      {
        label: { pt: 'Pagamento', en: 'Repayment' },
        value: { pt: '30 dias depois, total ou em prestações', en: '30 days later, in full or in instalments' },
      },
      {
        label: { pt: 'Compras online', en: 'Online shopping' },
        value: { pt: 'Protegidas com código OTP', en: 'Protected by an OTP code' },
      },
      {
        label: { pt: 'Limite', en: 'Limit' },
        value: { pt: 'O plafond que o banco lhe atribuir', en: 'The credit line the bank gives you' },
      },
      { label: { pt: 'Comissões', en: 'Fees' }, value: PRICING },
    ],
    lossLine: '(+244) 222 641 849',
    look: { from: '#0A3A8C', to: '#001A48', ink: '#A9C8FF', accent: '#00A1E0', pattern: 'dots', pageTint: '#000E23' },
    faceLabel: 'Visa',
    source: 'https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-credito-bai-classic',
  },
  {
    id: 'taag',
    kind: 'credit',
    name: { pt: 'Crédito Multicaixa TAAG', en: 'Multicaixa TAAG Credit' },
    pitch: {
      pt: 'Crédito pensado para comprar bilhetes de avião da TAAG e pagar ao mês.',
      en: 'Credit made for buying TAAG plane tickets and paying monthly.',
    },
    network: { pt: 'Multicaixa', en: 'Multicaixa' },
    where: { pt: 'Angola', en: 'Angola' },
    facts: [
      {
        label: { pt: 'Limite', en: 'Limit' },
        value: { pt: 'De Kz 100 000 a Kz 8 000 000', en: 'From Kz 100,000 to Kz 8,000,000' },
      },
      { label: { pt: 'Pagamento', en: 'Repayment' }, value: { pt: 'Débito mensal automático', en: 'Automatic monthly debit' } },
      { label: { pt: 'Validade', en: 'Valid for' }, value: { pt: 'Até 4 anos', en: 'Up to 4 years' } },
      { label: { pt: 'Comissões', en: 'Fees' }, value: PRICING },
    ],
    lossLine: '(+244) 924 100 100',
    look: { from: '#C2142F', to: '#560916', ink: '#FFE4E9', accent: '#FF6378', pattern: 'stripes', pageTint: '#1C050A' },
    faceLabel: 'Multicaixa',
    source: 'https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-de-credito-multicaixa-taag',
  },
  {
    id: 'flex',
    kind: 'prepaid',
    name: { pt: 'FLEX Combustível', en: 'FLEX Fuel' },
    pitch: {
      pt: 'Pré-pago só para combustível. Ajuda a controlar os gastos de uma frota.',
      en: 'Prepaid for fuel only. Helps keep a fleet’s spending under control.',
    },
    network: { pt: 'EMIS', en: 'EMIS' },
    where: { pt: 'Postos Sonangol e TotalEnergies', en: 'Sonangol and TotalEnergies stations' },
    facts: [
      {
        label: { pt: 'Carregamento', en: 'Top-up' },
        value: { pt: 'Um a um ou em massa, pelo BAI Directo', en: 'One by one or in bulk, via BAI Directo' },
      },
      { label: { pt: 'Uso', en: 'Use' }, value: { pt: 'Só combustível', en: 'Fuel only' } },
      { label: { pt: 'Comissões', en: 'Fees' }, value: PRICING },
    ],
    lossLine: '(+244) 924 100 100',
    look: { from: '#0E7C66', to: '#06302A', ink: '#CBF6E7', accent: '#2BD4A4', pattern: 'grid', pageTint: '#04160F' },
    faceLabel: 'EMIS',
    source: 'https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-flex',
  },
]

export const DEFAULT_CARD_ID = 'classic' as const
