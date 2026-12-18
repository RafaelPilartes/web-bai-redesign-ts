# Auditoria do site público do Banco BAI

Consultado a **18-12-2026**. Base de toda a fase 1 do conceito não oficial de redesenho.

Como se fez:
- Cerca de 50 páginas descarregadas e lidas (HTML e texto), além do mapa do site, das três folhas de estilo e dos três PDF legais ligados no rodapé.
- Medições num Chrome automatizado a 1440×900 e a 390×844 (iPhone), com capturas antes e depois de percorrer a página.
- Cada facto tem a página de onde veio. Quando algo não foi encontrado, diz-se.

Notas:
- Os valores em Kz, prazos e limites são os que o BAI publica. O conceito reescreve-os em linguagem mais clara, mas não muda nenhum número.
- Em "o que está mal", as medições são deste dia e desta ligação, e podem variar.

---

## 1. Mapa do site

O site corre em Umbraco: os ficheiros estão em `/media/` e as folhas de estilo em `/sb/` e `/sc/`. Está em `pt` e `en`, e a raiz redirecciona para `/pt/particulares`.

O mapa do site tem **3389 links internos únicos**. Destes, **2005 são fichas de agentes bancários** (casas de câmbio, postos). Muitas páginas existem repetidas em vários segmentos, por exemplo `/pt/particulares/servicos/servico-kwik`, `/pt/afluente/…`, `/pt/premium/…` e `/pt/empresas/…`.
Fonte: https://www.bancobai.ao/pt/mapa-do-site

### Segmentos (barra de topo)

| Segmento | URL | Links no mapa |
|---|---|---|
| Particulares (página inicial) | https://www.bancobai.ao/pt/particulares | 205 |
| Afluente | https://www.bancobai.ao/pt/afluente | 273 |
| Premium | https://www.bancobai.ao/pt/premium | 181 |
| Empresas | https://www.bancobai.ao/pt/empresas | 218 |
| Agente Bancário | https://www.bancobai.ao/pt/agente-bancario | 2005 |
| Institucional | https://www.bancobai.ao/pt/institucional | 321 |
| Imobiliário | https://www.bancobai.ao/pt/imobiliario | 59 |
| Relações com Investidores | https://www.bancobai.ao/pt/relacoes-com-investidores | 110 |

Fora dos segmentos há ainda: Câmbios e Valores (`/pt/cambios-e-valores`), Preçário (`/pt/precario`), Pontos/Agências/ATM/Wi‑Fi (`/pt/pontos`), Formulários (`/pt/formularios`) e Mapa do site.

### Particulares: menu principal
Fonte: https://www.bancobai.ao/pt/particulares (menu)

- **Produtos**
  - Contas
  - Cartões
  - Crédito
  - Poupança
  - Seguros
- **Serviços**
  - Abertura de conta online
  - BAI Directo (Internet Banking)
  - BAI Paga
  - Serviço KWiK
  - Emissão de facturas genéricas
  - Western Union
- **Apoio ao cliente**
  - Linha 24
  - Perguntas frequentes
  - Reclamações
  - Sugestões
  - Denúncias
  - Informações sobre contas penhoradas
- **Segurança e Fraude**
- **Validar Documentos**

Na página inicial de Particulares, por ordem:
1. Carrossel no hero, com oito slides: Preçário, Cartão Multimarca Mastercard, dois comunicados, Agente BAI, Bank of China, Validador de documentos…
2. Barra "Eu quero" (Preçário, Poupança, Crédito Habitação, Seguros…).
3. Três destaques (BAI Directo, Wi‑Fi grátis, Preçário).
4. "Simule o seu Crédito".
5. Câmbios (EUR, GBP, USD, ZAR), com um rótulo "Actualizado em …". **Correcção:** esse rótulo mostra a hora a que a página é servida, não a hora de publicação das taxas (ver 2.7). A versão anterior desta auditoria dizia "15:52:02", o que não se confirma nos ficheiros guardados.
6. "Reputação e reconhecimento" (prémios Global Finance, Euromoney, The Banker e International Bank).
7. Rodapé.

Fonte: https://www.bancobai.ao/pt/particulares

---

## 2. Produtos e serviços: Particulares

### 2.1 Contas
Fonte: https://www.bancobai.ao/pt/particulares/produtos/contas

| Conta | O que é | Montante de abertura | Fonte |
|---|---|---|---|
| Conta à Ordem BAI | Depósito em kwanzas, movimentável a qualquer momento. Traz Cartão Multicaixa e acesso ao BAI Directo. | Ao balcão: **Kz 40 000** (ou equivalente em USD). Online: **gratuito**. | https://www.bancobai.ao/pt/particulares/produtos/contas/conta-a-ordem-bai |
| Conta Salário BAI | Para receber o salário, sem restrições de movimento. Cartão Multicaixa gratuito. | **Isento** | https://www.bancobai.ao/pt/particulares/produtos/contas/conta-salario-bai |
| Conta à Ordem Pensionista BAI | Para domiciliar pensões. Exige inscrição no INSS, numa caixa de previdência ou num fundo de pensões. | **Isento** | https://www.bancobai.ao/pt/particulares/produtos/contas/conta-a-ordem-pensionista-bai |
| Conta Simplificada BNA | Conta em kwanzas para inclusão financeira (Instrutivo 8/2020 do BNA). Abre-se na agência ou num agente bancário. | Fins pessoais **Kz 5 000** · comerciais Kz 10 000 · comerciais TPA Kz 20 000. Saldo diário máximo (pessoal): **Kz 300 000**. Créditos por mês (pessoal): **Kz 600 000**. | https://www.bancobai.ao/pt/particulares/produtos/contas/conta-simplificada-bna |

Comissões de todas as contas: "de acordo com o preçário em vigor". O preçário foi publicado a 27-11-2026, com um resumo de alterações a 04-12-2026: https://www.bancobai.ao/pt/precario

**Abertura de conta online**
- Só na app BAI Directo, sem custos e em "7 passos".
- O processo inclui: escolher "Abertura de Conta", validar o telefone, fotografar o BI frente e verso, gravar um vídeo de 5 segundos com o BI na mão a dizer "Com o BAI Directo é fácil" e receber as credenciais.
- Fonte: https://www.bancobai.ao/pt/particulares/servicos/abertura-de-conta-online

### 2.2 Cartões
Fonte: https://www.bancobai.ao/pt/particulares/produtos/cartoes

| Cartão | Tipo / rede | Factos publicados | Linha de perda | Fonte |
|---|---|---|---|---|
| **Débito Multicaixa** | Débito, rede Multicaixa (Angola) | Sem custo de adesão. Validação por PIN. Alteração de PIN, consulta de movimentos, levantamento sem cartão e pagamento de serviços (água, luz, telefone, TV, recargas). | (+244) 222 641 849 | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-debito-multicaixa |
| **Débito Multimarca Mastercard** | Débito: Multicaixa em Angola, Mastercard no estrangeiro | Físico e digital, contactless, compras online nacionais e internacionais. | (+244) 924 100 100 | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-de-debito-multimarca-mastercard |
| **Kamba (Visa Pré‑Pago)** | Pré‑pago personalizado, rede Visa, Angola e estrangeiro | Sem juros. Carregamento pelo BAI Directo, só em kwanzas. Levantamentos até ao **equivalente a 1 000 USD/mês**. Até **5 cartões por titular** (familiares). Validade **4 anos**. Emissão em **24 h a 72 h** consoante o balcão. OTP e Verified by Visa. | (+244) 222 641 849 | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-kamba · FAQ: https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-kamba/perguntas-frequentes |
| **Crédito Multicaixa** | Crédito, rede Multicaixa (Angola) | Limite = plafond atribuído. Pagamento total ou parcelado. Levantamentos a crédito em ATM. | (+244) 222 641 849 | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-credito-multicaixa |
| **Crédito BAI Classic** | Crédito, rede Visa | Compras e levantamentos em Angola e no exterior. "Pague 30 dias depois". Pagamento total ou parcelado. OTP online. | (+244) 222 641 849 | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-credito-bai-classic |
| **Crédito Multicaixa TAAG** | Crédito para pagar bilhetes TAAG | Limite **Kz 100 000 a Kz 8 000 000**, consoante a capacidade de endividamento. Validade até **4 anos**. Débito mensal automático. | (+244) 924 100 100 | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-de-credito-multicaixa-taag |
| **FLEX** | Pré‑pago, rede EMIS, só combustível | Postos Sonangol e TotalEnergies. Carregamento individual ou em massa pelo BAI Directo. Pensado para frotas. | (+244) 924 100 100 | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-flex |

- Nenhum cartão tem TAEG ou anuidade na página: aparece sempre "De acordo com o preçário BAI em vigor". **Não encontrei valores de comissões** fora do PDF do preçário.
- A FAQ geral também lista **BAI Gold** e **BAI Platinum**, mas estes cartões não têm página de produto (https://www.bancobai.ao/pt/particulares/apoio-ao-cliente/perguntas-frequentes).
- Aspecto visual dos cartões reais: ver a secção 5.1, com as cores medidas nas imagens oficiais de cada página. Uma versão anterior desta auditoria descrevia o Débito Multicaixa como laranja; estava errado, porque o cartão dessa página é azul.

### 2.3 Crédito
Fonte: https://www.bancobai.ao/pt/particulares/produtos/credito

| Produto | Factos | Fonte |
|---|---|---|
| Crédito Pessoal Online BAI Directo | Só se subscreve no BAI Directo, sem notário. De **Kz 50 001 a Kz 30 000 000**, até **60 meses**, com **taxa de esforço até 35%** do salário base. Condições: conta há 12 meses, 18 a 60 anos, sem incumprimento na CIRC há 12 meses, 6 salários seguidos, 6 meses de vínculo laboral. Taxa de juro: "de acordo com o preçário". | https://www.bancobai.ao/pt/particulares/produtos/credito/credito-pessoal-online-bai-directo |
| Crédito Habitação | Até **90%** do valor do imóvel, com 10% de fundos próprios. Até **300 meses**, taxa de esforço **35%**. Garantias: domiciliação do salário, seguro de vida e hipoteca. | https://www.bancobai.ao/pt/particulares/produtos/credito/credito-habitacao |
| Crédito Adianta Já | Adiantamento automático 24/7 pelo BAI Directo, de **Kz 2 000 a Kz 50 000**. Pagamento automático **61 dias** depois. Renovável. | https://www.bancobai.ao/pt/particulares/produtos/credito/credito-adianta-ja |
| Outros listados | Crédito BAI Seguro, Crédito Pensionista BAI, Crédito à Habitação Bonificado, Carta de Crédito Nacional, Descoberto Bancário, Descoberto Autorizado Compensado, Leasing Automóvel | menu de Crédito |

**Simulador de crédito**
- É um iframe de `bai-fe-external.bancobai.ao/Calculator`.
- **Não encontrei taxas de juro publicadas** em HTML. Por isso, o simulador do conceito usa uma taxa de exemplo, marcada como tal.
- Fonte: https://www.bancobai.ao/pt/particulares/simulador-de-credito

### 2.4 Poupança e seguros
- **Poupança:** Depósito a Prazo BAI, Rendimento Crescente, Depósito a Prazo Directo, DP Net7 ("em 7 dias no BAI Directo"), DP Super BAI e Conta Jovem BAI. Sem taxas na página. https://www.bancobai.ao/pt/particulares/produtos/poupanca
- **Seguros:** Acidentes Pessoais, Automóvel, BAI Saúde para Todos, Equipamento Electrónico, Protecção contra Assaltos, Viagem, Vida e Multirriscos Habitação. https://www.bancobai.ao/pt/particulares/produtos/seguros

### 2.5 BAI Directo (app e internet banking)
Fonte: https://www.bancobai.ao/pt/particulares/servicos/internet-banking

- Canal não presencial para telemóvel, computador e tablet. O botão "Aceder" leva a https://ib.bancobai.ao. Apps: [App Store](https://apps.apple.com/us/app/bai-directo/id454984675) e [Google Play](https://play.google.com/store/apps/details?id=ao.bai.https).
- O que permite fazer:
  - consultar o saldo;
  - poupar;
  - levantar sem cartão;
  - transferir **até Kz 50 000 000/dia**, tanto no mesmo banco como para outros bancos;
  - pagar em lojas e pagar serviços públicos.
- Funcionalidades listadas:
  - posição integrada e extractos;
  - transferências intra e interbancárias;
  - pagamentos (recargas, TV/Internet, impostos, serviços públicos, companhias aéreas, habitação, seguros, ensino);
  - cartões (saldos, movimentos, cancelamentos);
  - gestão de beneficiários;
  - SMS Banking pelo **4224**;
  - para empresas: operadores, pagamento de impostos (DLI) e pagamento por ficheiros (PPF).
- Segurança: número de adesão de 6 dígitos e chave de acesso. As transacções confirmam-se por **SMS token**.
- Custos: tem activação e mensalidade "de acordo com o preçário". **Não encontrei os valores.**
- Também o podem usar não clientes, que entram pela abertura de conta online.
- Os limites de transferência estão num PDF: https://www.bancobai.ao/media/bdhn2otl/limites-diarios-de-transferencia-no-bai-directo-copiar.pdf

### 2.5.1 A app real (consulta de 18-12-2026)
- **Os links da app no site do BAI estão partidos.** O site liga a https://apps.apple.com/us/app/bai-directo/id454984675 e a https://play.google.com/store/apps/details?id=ao.bai.https. Os dois devolvem 404, e a ficha id454984675 já não existe na API do iTunes, em nenhum país. (https://www.bancobai.ao/pt/particulares/servicos/internet-banking)
- **As apps actuais** chamam-se **BAI Particular** (App Store: https://apps.apple.com/ao/app/bai-particular/id6472233886, versão 1.25.03 de 22-10-2026, nota média 3,0 em 1034 avaliações; Google Play: `ao.bai.baidirecto.beta`) e **BAI Empresa** (https://apps.apple.com/ao/app/bai-empresa/id6479080857).
- **Linguagem visual nas capturas públicas da App Store e do Google Play:**
  - cabeçalho em faixa com gradiente (azul → verde-azulado → laranja) e o símbolo do BAI;
  - folha branca de cantos arredondados por cima da faixa;
  - campos com rótulo pequeno;
  - botão principal azul-céu com seta;
  - passos com anel de progresso ("Passo 1/5");
  - cartão "Já aderiu ao BAI Directo?".

  As capturas públicas só mostram o login, a validação de identidade por vídeo e a adesão. **Não encontrei capturas públicas** do ecrã inicial, dos movimentos nem das transferências.
- **Funcionalidades anunciadas pelo BAI:**
  - validação de operações por biometria, com Face ID ou impressão digital: https://www.bancobai.ao/pt/institucional/imprensa/noticias/bai-directo-validacao-de-operacoes-por-leitura-biometrica
  - código de confirmação também por WhatsApp: https://www.bancobai.ao/pt/institucional/imprensa/noticias/bai-directo-recepcao-do-codigo-de-confirmacao-via-whatsapp
  - geolocalização de ATM, saldo do Kamba em tempo real, QR Code, Crédito Pessoal Online e gestor com vídeo: https://www.bancobai.ao/pt/institucional/imprensa/noticias/actualizacao-do-bai-directo
  - bloqueio do cartão e recuperação de credenciais na app: https://www.bancobai.ao/pt/agente-bancario/servicos/internet-banking/melhorias-bai-directo
- **O Multicaixa Express não é do BAI.** É a app da EMIS (App Store id1433675921). Fica fora dos ecrãs do conceito.
- **No conceito**, os ecrãs mantêm a estrutura reconhecível da app real: faixa de cabeçalho, folha branca, passos com anel, botão azul-céu e confirmação por biometria. O gradiente usa só os azuis da marca.

**BAI Paga**
- Pagar com código QR ou por referência, a partir do BAI Directo, em lojas físicas e online. O cliente recebe uma notificação instantânea.
- Fonte: https://www.bancobai.ao/pt/particulares/servicos/bai-paga

### 2.6 Transferências instantâneas: KWiK
- **O nome confirma-se: KWiK.** A notícia do BAI diz: "Receba e efectue as suas transferências KWiK pelo BAI Directo de forma rápida, para qualquer Banco ou carteira móvel 24h/7dias." No BAI Directo, o caminho é Transferências → KWiK, para "enviar dinheiro em segundos". https://www.bancobai.ao/pt/institucional/imprensa/noticias/transferencia-kwik
- **É o sistema da EMIS.** O Instrutivo n.º 14/2022 do BNA, publicado no site da EMIS, regula a adesão ao Sistema de Transferências Instantâneas operado pela EMIS – Empresa Interbancária de Serviços: https://emis.co.ao/media/oexcol2y/instrutivo-n-º-14-2022-de-14-de-dezembro-de-2022-adesa-o-e-participac-a-o-ao-sistema-de-transfere-ncia-instanta-neas.pdf. Segundo a imprensa, foi lançado em Outubro de 2023 e aceita como destino IBAN, telemóvel, alcunha ou e‑mail: https://www.verangola.net/va/pt/072023/BancaSeguros/36464/Kwik-instrumento-de-transferências-instantâneas-já-foi-lançado.htm (fonte externa, não é do BAI).
- A página do serviço no BAI (`/pt/particulares/servicos/servico-kwik`) faz **302 para https://kwik.ao/**, que hoje mostra "Site em manutenção".
- **Não encontrei**, no site do BAI, limites nem comissões específicos do KWiK.

### 2.7 Câmbio
- A tabela de compra e venda em AKZ tem 15 moedas: AED, CAD, CHF, CNY, DKK, EUR, GBP, JPY, MZN, NAD, NOK, SEK, USD, XAF e ZAR. Tem separadores "Divisas" e "Notas".
- **Fonte dos valores usados no conceito:** tabela "Divisas" de https://www.bancobai.ao/pt/cambios-e-valores, descarregada a **18-12-2026 às 15:40 (hora de Luanda)**. O HTML ficou guardado nessa hora, e todos os valores abaixo estão nesse ficheiro:

  | Moeda | Compra (AKZ) | Venda (AKZ) |
  |---|---|---|
  | USD | 979,56310 | 999,15440 |
  | EUR | 1 049,30840 | 1 070,29460 |
  | GBP | 1 253,43950 | 1 278,50830 |
  | ZAR | 55,37800 | 56,48560 |
  | CNY | 146,14480 | 149,06770 |
  | CHF | 1 128,65950 | 1 151,23270 |

- **Não há hora de publicação.** O rótulo "Actualizado em dd/mm/aaaa hh:mm:ss" que aparece nos widgets de câmbio é igual à hora do pedido. Por exemplo:
  - `en.html`, guardado às 15:40:58, diz 15:40:57;
  - `pt_empresas.html`, guardado às 15:40:28, diz 15:40:28.

  Por isso o conceito diz "tabela consultada às 15:40" e não "publicada às". A hora "15:52" que estava antes no conceito estava errada e foi corrigida.
- Fonte: https://www.bancobai.ao/pt/cambios-e-valores
- **Não encontrei histórico público** de cotações no site do BAI. O gráfico do conceito usa **dados de exemplo, marcados como tal**. O valor do dia aparece com a data da consulta.

### 2.8 Segurança e fraude
Fonte: https://www.bancobai.ao/pt/particulares/seguranca-e-fraude

- **Actualizações da app:** só pela Play Store e pela App Store.
- **Denúncias:** por e‑mail ou formulário.
- **Senhas:** não partilhar, não anotar, mudar com regularidade.
- **Sites:** confirmar que o endereço começa por HTTPS.
- **Prémios:** nunca preencher formulários de prémios. O texto diz: "o BAI nunca solicita os dados por formulários, sms ou telefone".
- A página traz alertas sobre fraude por e‑mail, chamada e SMS, e um glossário de 18 termos (phishing, smishing, vishing, skimming…).

### 2.9 Apoio ao cliente
- **Linha de apoio (24/7):** (+244) 924 100 100, "chamadas grátis para números Unitel". Também atende por WhatsApp e e‑mail. https://www.bancobai.ao/pt/particulares/apoio-ao-cliente/linha-24
- **Reclamações:** por e‑mail, no site, na linha ou no WhatsApp, ao balcão, num agente ou por carta.
  - Prazos (Aviso 12/16 do BNA, art. 23.º): **20 dias** se envolver uma instituição, **30 dias** se envolver duas ou mais e **60 dias** se envolver instituições no estrangeiro.
  - Segunda instância: o Provedor do Cliente. Também se pode reclamar ao BNA.
  - Fonte: https://www.bancobai.ao/pt/particulares/apoio-ao-cliente/reclamacoes
- **Agências e ATM:** https://www.bancobai.ao/pt/pontos

---

## 3. Produtos e serviços: Empresas
Fonte: https://www.bancobai.ao/pt/empresas (menu e destaques)

- **Contas:** Conta à Ordem Pessoa Colectiva, Conta Escrow, Conta Fiduciária, Conta Simplificada BNA e **Conta TPA+**. A TPA+ é em kwanzas, para empresas com TPA do BAI, e rende juros todos os meses conforme o saldo.
- **Cartões:** Crédito BAI Business (bens e serviços em Angola e no exterior), Crédito Multicaixa Corporativo, Mastercard Corporativo e FLEX.
- **Crédito:**
  - Modernização e Expansão;
  - Conta Corrente Caucionada;
  - Facilidade de Tesouraria (importadores);
  - Descoberto Autorizado Empresa;
  - Garantias Bancárias;
  - Crédito BAI Concessionária (concessionárias da Sonangol);
  - Crédito Seguro Empresa (agricultura);
  - **Crédito Crescer Mulher**, para MPME com pelo menos 51% de capital feminino;
  - Crédito Eco Futuro;
  - **Adiantamento de Liquidez (factoring e confirming)**;
  - Crédito PAC Express Mais (à Tesouraria e ao Investimento), ao abrigo do Aviso 10/2024 do BNA;
  - Soluções Agronegócio.
- **Poupança:** Depósito a Prazo Flash, que rende ao fim de 48 horas.
- **Seguros:** frota automóvel, acidentes de trabalho, saúde, multirriscos de estabelecimento e de indústria, mercadorias transportadas.
- **Serviços:** transferências nacionais e para o estrangeiro (https://www.bancobai.ao/pt/empresas/servicos/transferencias), recolha e entrega de valores, TPA, TPO (terminal de pagamento online), serviços de pagamentos (impostos, por referência, em massa), cobranças, e‑BAI, é‑Kwanza.
- Para abrir conta, o site manda procurar "o CAE mais próximo". **Não encontrei** o que significa a sigla CAE.

---

## 4. O que está mal em UX

### Navegação e arquitectura de informação
1. **Oito segmentos na barra de topo** (Particulares, Afluente, Premium, Empresas, Agente Bancário, Institucional, Imobiliário, Relações com Investidores). Repetem quase o mesmo catálogo: o KWiK, por exemplo, existe em 4 segmentos. A pessoa tem de saber a que segmento pertence antes de ver um produto. ([mapa do site](https://www.bancobai.ao/pt/mapa-do-site))
2. **O mapa do site tem 3389 links**, 59% dos quais são fichas de agentes. Não ajuda ninguém a encontrar nada. ([mapa do site](https://www.bancobai.ao/pt/mapa-do-site))
3. **O hero da página inicial é um carrossel de 8 slides**. O primeiro é "Preçário" e há dois "Comunicado". A proposta do banco não aparece no primeiro ecrã. ([início](https://www.bancobai.ao/pt/particulares))
4. **A taxonomia de cartões é confusa.** As categorias são "Cartões de Débito", "Cartões de Crédito", "Cartões Pré‑Pagos", "kamba" e "cartões". "Kamba" é um produto, não uma categoria, e "cartões" repete o título. ([cartões](https://www.bancobai.ao/pt/particulares/produtos/cartoes))
5. **O comparador de cartões compara campos vazios**: cada cartão mostra "-" e "TAEG". O Classic e o Multimarca usam a mesma frase ("Para os amantes de compras online"). ([cartões](https://www.bancobai.ao/pt/particulares/produtos/cartoes))
6. **A página do KWiK sai do site** (302 para kwik.ao), e esse site está em manutenção. Para saber como funciona, só resta a notícia. ([KWiK](https://www.bancobai.ao/pt/particulares/servicos/servico-kwik))
7. **A FAQ "Transferências" só fala da CEOC** (contribuição sobre operações cambiais). Não diz nada sobre como transferir, nem sobre o KWiK ou os limites. ([FAQ transferências](https://www.bancobai.ao/pt/particulares/apoio-ao-cliente/perguntas-frequentes/servicos/transferencias))
8. **A FAQ do Kamba tem instruções internas para funcionários**, por exemplo "Em que situação devemos disponibilizar informação ao cliente", "Ficha informativa, disponível na intranet" e "vantagens competitivas face à concorrência". ([FAQ Kamba](https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-kamba/perguntas-frequentes))
9. **Os números de perda de cartão não batem certo**: umas páginas dão (+244) 222 641 849 e outras (+244) 924 100 100. ([Débito Multicaixa](https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-debito-multicaixa) vs [Multimarca](https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-de-debito-multimarca-mastercard))
10. **O preço quase nunca está na página.** Comissões, juros e anuidades remetem sempre para o PDF do preçário. ([preçário](https://www.bancobai.ao/pt/precario))
11. **Gralha num endereço**: `/pt/empresas/servicos/pai-paga` devia ser `bai-paga`. ([mapa do site](https://www.bancobai.ao/pt/mapa-do-site))

### Hierarquia e conteúdo
12. **Os títulos estão todos em maiúsculas** (CARTÃO KAMBA, CRÉDITO HABITAÇÃO). Os textos estão partidos com quebras de linha manuais no HTML, por isso as frases cortam a meio em qualquer largura que não seja a do desenho original. ([cartão Kamba](https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-kamba))
13. **Os benefícios são genéricos e iguais em todos os produtos** ("Seguro", "Cómodo", "Prático"). Não dizem nada de concreto sobre o produto.
14. **Os termos e condições estão desactualizados e com erros.** Mandam verificar o certificado no **Internet Explorer** e no **Netscape Navigator**, falam de **SSL 3.0 com chave de 128 bits** e dão o telefone **+224** 924 100 100, quando o indicativo de Angola é +244. O texto do PDF aparece duplicado e cortado na margem. ([PDF termos](https://www.bancobai.ao/media/4888/termos-e-condic-o-es-45.pdf) · [página](https://www.bancobai.ao/pt/particulares/servicos/internet-banking/termos-e-condicoes))
15. **O banner de cookies só tem "Fechar"**, mas as Regras de Cookies dizem que pelo banner se pode "habilitar ou desabilitar" os cookies. ([Regras de cookies, §5.1](https://www.bancobai.ao/media/df5a44gh/regras-de-utilizacao-de-cookies.pdf))

### Legibilidade, mobile e acessibilidade
16. **Na página inicial a 1440 px, o banner de cookies e o widget de chat "LUENA" ficam um por cima do outro**: o botão "Fechar" fica tapado pelo "Fale com a LUENA". A 390 px, o banner ocupa cerca de 40% do ecrã e o chat cai em cima do texto da política. (captura do [início](https://www.bancobai.ao/pt/particulares))
17. **Por baixo do hero, o conteúdo só aparece quando se faz scroll.** Numa captura de página inteira sem scroll fica tudo em branco, e o mesmo acontece em impressão e em leitores que não fazem scroll. ([início](https://www.bancobai.ao/pt/particulares))
18. **A página inicial tem 9 `<h1>`**, um por slide do carrossel, mais "Connecting..." do widget de chat. A página de segurança tem como único H1 "Connecting...". ([início](https://www.bancobai.ao/pt/particulares), [segurança](https://www.bancobai.ao/pt/particulares/seguranca-e-fraude))
19. **Não há link "saltar para o conteúdo"** e só existe 1 landmark (`header`/`nav`/`main`/`footer`) por página. Há 7 links ou botões visíveis sem nome acessível em todas as páginas medidas. Na página de cartões há 16 alvos de toque com menos de 24 px a 1440 px.
20. **Na captura da página inicial, o título do slide (azul‑escuro) ficou quase invisível** sobre o fundo azul durante a transição do carrossel.
21. **O `lang` é `pt-pt`.** O conteúdo é angolano; a etiqueta mais rigorosa seria `pt-AO`.

### Velocidade
Valores medidos em Chrome, com o tamanho dos recursos já descomprimidos.

| Página | Pedidos | Total | JS | Imagens | `load` (1440) |
|---|---|---|---|---|---|
| [Início](https://www.bancobai.ao/pt/particulares) | 107 | 8,6 MB | 4,8 MB | 1,9 MB | 10,6 s |
| [Cartões](https://www.bancobai.ao/pt/particulares/produtos/cartoes) | 67 | 8,8 MB | 4,7 MB | 2,7 MB | 5,2 s |
| [BAI Directo](https://www.bancobai.ao/pt/particulares/servicos/internet-banking) | 72 | 6,8 MB | 4,7 MB | 0,7 MB | 4,5 s |
| [Segurança e Fraude](https://www.bancobai.ao/pt/particulares/seguranca-e-fraude) | 123 | 28,9 MB | 16,3 MB | 9,0 MB | 26,7 s |

- Cada página carrega cerca de 4,7 MB de JavaScript, com o widget de chat e o GTM.
- Só a folha de estilo `css-frameworks-bundle` tem 192 KB e traz o Bootstrap inteiro. As cores por omissão do Bootstrap (#007bff, #28a745, #dc3545…) aparecem mais vezes do que as da marca.
- Num telemóvel fraco com rede móvel angolana, a página de segurança, que é justamente a que se quer que todos leiam, é a mais pesada.

---

## 5. Cores e tipografia da marca

Retirado das folhas de estilo do site: [frameworks](https://www.bancobai.ao/sb/css-frameworks-bundle.css.v1234771), [preload](https://www.bancobai.ao/sb/css-preload-bundle.css.v1234771) e [página](https://www.bancobai.ao/sc/bb618547.f2962a1c.2302ad25.5fb5983c.9b0382dd.b182be25.css.v1234771).

| Papel | Hex | Uso no site |
|---|---|---|
| Azul BAI (marinho) | `#002D74` | títulos, botão BAI DIRECTO, logótipo (27 ocorrências) |
| Azul claro / ciano | `#00A1E0` | barra de menu, botões "Saiba mais" (28) |
| Azul ciano escuro | `#0081B8` | hover |
| Marinho profundo | `#001A48`, `#000E23` | fundos escuros e gradientes do hero |
| Azul acinzentado | `#99ABC7` | texto secundário em fundo escuro |
| Gradiente dos heros | marinho → ciano, com laranja e vermelho em alguns slides | heros e cartões (imagens) |

**Tipografia:** **Rubik**, servida pelo Google Fonts com eixo variável de 300 a 900 (74 declarações `font-family:"Rubik"`).

**Como o conceito afina a marca**
- O marinho `#002D74` é a âncora. À volta dele cria-se uma escala de azuis com contraste verificado, em vez das cores por omissão do Bootstrap.
- O ciano `#00A1E0` fica só como cor de acção e de foco. Em texto sobre branco não passa AA, por isso usa-se uma variante mais escura.
- O nome "BAI" é escrito na fonte do projecto. **Não se usa o ficheiro do logótipo** (`/media/2581/logo_novos_prancheta-1-copia-2.svg`).

### 5.1 Cores dos cartões reais

Medidas a 18-12-2026 nas imagens publicadas em cada página de cartão. O método foi a quantização da imagem a 6 cores, mais leituras pontuais na face do cartão. O conceito usa só estas cores e um acabamento semelhante, com motivos desenhados por nós, sem copiar a arte.

| Cartão | Página oficial | Imagem medida | Cores medidas (claro → escuro) | Arte e acabamento do real | Motivo no conceito | Tom da página |
|---|---|---|---|---|---|---|
| Débito Multicaixa | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-debito-multicaixa | https://www.bancobai.ao/media/2371/cartao-06.png | `#50AED7` `#1F8AC5` `#0669AE` `#17437E`, pormenor `#B9CFCC` | Azul vivo, rosetas de pontos brancos à direita, brilhante | rosetas de pontos | `#0A2447` |
| Débito Multimarca Mastercard | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-de-debito-multimarca-mastercard | https://www.bancobai.ao/media/rqdan5qj/designer-29.png | `#E28134` `#C22F1E` `#BD2718` `#9F2C1A` | Laranja a vermelho, linhas finas, brilhante | malha de linhas | `#2A0B07` |
| Kamba Visa Pré-Pago | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-kamba | https://www.bancobai.ao/media/2409/cartao-08.png (também `/media/2396/mockups_prancheta-1-copia-9.png`) | `#333120` `#212016` `#0D0C08` `#050503`, padrão `#C8C3AD` `#606151` | Preto com treliça geométrica dourada | treliça dourada, metalizado | `#151515` |
| Crédito Multicaixa | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-credito-multicaixa | https://www.bancobai.ao/media/2400/cm_peq-03.png | `#A05645` `#64322C` `#3B1C1E` `#291F1F`, verde `#495141`, `#A08474` | Pintura de paisagem em tons de terra, mate | pinceladas em tons de terra | `#1F1515` |
| Crédito BAI Classic | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-credito-bai-classic | https://www.bancobai.ao/media/2413/classic-22-03.png | `#175C8A` `#114166` `#091F39` `#0B1321`, pontos `#9AAEB0` | Azul-marinho com círculos de pontos, brilhante | discos de meio-tom | `#0B1321` |
| Crédito Multicaixa TAAG | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-de-credito-multicaixa-taag | https://www.bancobai.ao/media/5oilzfgg/cartao-credito-multicaixa-taag_banner.png | `#F0F0EF` `#E4E3E0` `#D6D2CC` `#B8AA9D`, acento `#F68529` | Cinza-prata claro com céu e avião, nacarado | nuvens e rasto, sem avião nem logótipo | `#24211C` |
| FLEX | https://www.bancobai.ao/pt/particulares/produtos/cartoes/cartao-flex | https://www.bancobai.ao/media/1k3bbyeb/cartao2-15.png (também `/media/2394/mockups_prancheta-1-copia-7.png`) | `#FDE553` `#FCD23A` `#F7B627` `#F5941E` `#D47F20`, `#984A15` | Amarelo a laranja com setas, brilhante | setas | `#2B1606` |

- Ficaram confirmados os 7 cartões de particulares que o site lista. Não houve nenhum por confirmar.
- O tom só se aplica à secção onde o cartão aparece; o resto do site fica sempre nos azuis da marca e em neutros. No Kamba usa-se um grafite neutro (`#151515`) em vez do preto-oliva do cartão, para não puxar ao verde.
- O tom que a secção assume é o tom mais escuro de cada cartão, escurecido para o texto branco passar AA. No Classic é o próprio `#0B1321`.
- Há cartões laranja, mas só dois: o Multimarca Mastercard (laranja a vermelho) e o FLEX (amarelo a laranja). Verde só aparece como pormenor na pintura do Crédito Multicaixa.
- O texto impresso usa a cor do real: branco em quase todos, `#231F20` no FLEX e cinza-acastanhado no TAAG.

---

## 6. O que isto decide para o conceito

| Problema | Resposta no conceito |
|---|---|
| 8 segmentos e catálogo repetido | Duas portas (Particulares e Empresas), com serviços partilhados (BAI Directo, KWiK, câmbio, segurança, apoio) fora dos segmentos |
| Carrossel de comunicados | Um hero com uma só mensagem e o cartão 3D |
| Categorias "kamba" e "cartões" | Filtro por tipo (débito, crédito, pré‑pago) e comparador com o que é publicado (rede, onde funciona, limites conhecidos, linha de perda) |
| KWiK sem página | Página de transferências instantâneas com a explicação e a animação |
| FAQ com texto interno | Perguntas reescritas do ponto de vista do cliente |
| Termos desactualizados | Página com índice, resumo em linguagem simples, pontos-chave e link para o PDF oficial |
| Pesado e cheio de JS de terceiros | Sem widgets de terceiros, 3D carregado à parte e versão leve para telemóveis fracos |
| Cookies e chat sobrepostos | Sem chat nem cookies, e nada fixo além da faixa de conceito |
