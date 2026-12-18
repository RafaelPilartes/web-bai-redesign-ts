import type { Card } from '../types/card.interface'

const PRICING = { pt: 'No preçário em vigor', en: 'In the current price list' }

/**
 * Personal cards listed on bancobai.ao (consulted 2026-12-18).
 * Facts come from each card page; wording is ours. Looks are our own drawings: colours are
 * sampled from the official card image on each page (`look.sourceImage`), the motif only
 * echoes the kind of artwork the real card has. Never a copy of it.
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
    look: { stops: ['#50AED7', '#1F8AC5', '#0669AE', '#17437E'], angle: 25, ink: '#FFFFFF', accent: '#50AED7', detail: '#B9CFCC', pattern: 'rosettes', finish: 'gloss', pageTint: '#0A2447', sourceImage: 'https://www.bancobai.ao/media/2371/cartao-06.png' },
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
    look: { stops: ['#E28134', '#C22F1E', '#BD2718', '#9F2C1A'], angle: 30, ink: '#FFFFFF', accent: '#E28134', detail: '#E28134', pattern: 'mesh', finish: 'gloss', pageTint: '#2A0B07', sourceImage: 'https://www.bancobai.ao/media/rqdan5qj/designer-29.png' },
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
    look: { stops: ['#333120', '#212016', '#0D0C08', '#050503'], angle: 35, ink: '#C8C3AD', accent: '#C8C3AD', detail: '#606151', pattern: 'lattice', finish: 'metallic', pageTint: '#151515', sourceImage: 'https://www.bancobai.ao/media/2409/cartao-08.png' },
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
    look: { stops: ['#A05645', '#64322C', '#3B1C1E', '#291F1F'], angle: 20, ink: '#FFFFFF', accent: '#A08474', detail: '#495141', pattern: 'painted', finish: 'matte', pageTint: '#1F1515', sourceImage: 'https://www.bancobai.ao/media/2400/cm_peq-03.png' },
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
    look: { stops: ['#175C8A', '#114166', '#091F39', '#0B1321'], angle: 30, ink: '#FFFFFF', accent: '#175C8A', detail: '#9AAEB0', pattern: 'halftone', finish: 'gloss', pageTint: '#0B1321', sourceImage: 'https://www.bancobai.ao/media/2413/classic-22-03.png' },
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
    look: { stops: ['#F0F0EF', '#E4E3E0', '#D6D2CC', '#B8AA9D'], angle: 15, ink: '#5C564B', accent: '#F68529', detail: '#B8AA9D', pattern: 'clouds', finish: 'pearl', pageTint: '#24211C', sourceImage: 'https://www.bancobai.ao/media/5oilzfgg/cartao-credito-multicaixa-taag_banner.png' },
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
    look: { stops: ['#FDE553', '#FCD23A', '#F7B627', '#F5941E', '#D47F20'], angle: 25, ink: '#231F20', accent: '#F5941E', detail: '#984A15', pattern: 'arrows', finish: 'gloss', pageTint: '#2B1606', sourceImage: 'https://www.bancobai.ao/media/1k3bbyeb/cartao2-15.png' },
    faceLabel: 'EMIS',
    source: 'https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-flex',
  },
]

export const DEFAULT_CARD_ID = 'classic' as const
