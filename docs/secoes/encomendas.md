# 📦 Encomendas

Chega de caçar código de rastreio no e-mail. A seção **Encomendas** reúne, numa **tabela**,
todos os seus pedidos e compras online — com o código de rastreio, a transportadora e o
**status de cada envio**, do pedido à entrega.

::: tip 📷 Captura sugerida
A tabela de Encomendas com vários pedidos em status diferentes (selos coloridos) →
`docs/public/img/encomendas-tabela.png`.
:::

## O que é

Um **rastreador de pedidos** em formato de tabela. Cada linha é uma encomenda com **produto**,
**loja**, **transportadora**, **código de rastreio** e um **status colorido** que mostra em que
etapa o envio está. O acompanhamento é **manual** (você define o status) — assim funciona
**offline** e sem depender de nenhum serviço externo.

## Para que serve

- Guardar num só lugar os códigos de rastreio de todas as compras online.
- Saber de relance **o que já chegou**, **o que está a caminho** e **o que ainda nem postou**.
- Copiar o código e abrir a página de rastreio da transportadora **sem sair do planner**.

## Como usar (passo a passo)

1. Toque em **+** para adicionar uma encomenda.
2. Preencha:
   - **Produto** — o que você pediu (ex.: "Tênis de corrida").
   - **Loja** — marketplace ou site (ex.: Amazon, Shopee…).
   - **Transportadora** — escolha uma das opções (Correios, Jadlog, Loggi, Mercado Livre,
     AliExpress, Amazon, DHL, FedEx…) ou **Outra** para digitar o nome.
   - **Código de rastreio** e, se quiser, um **link de rastreio** direto.
   - **Status** e as **datas** (pedido, previsão de entrega e, quando chegar, data de entrega).
   - Opcional: **valor pago**, **cor** de destaque e **notas**.
3. **Salve**. A encomenda entra na tabela, ordenada por urgência (o que exige atenção primeiro).
4. Conforme o envio anda, **atualize o status** — direto na tabela ou pela edição.

::: tip 📷 Captura sugerida
O formulário de nova encomenda, com transportadora e status →
`docs/public/img/encomendas-form.png`.
:::

## Status do envio

Cada encomenda passa por uma sequência de status, cada um com sua **cor**:

- **Pedido feito** — comprou, aguardando a loja postar.
- **Postado** — a transportadora recebeu o pacote.
- **Em trânsito** — a caminho.
- **Saiu para entrega** — sai hoje para o seu endereço.
- **Entregue** — chegou (a data de entrega é preenchida automaticamente).
- **Problema** — extraviado, devolvido ou qualquer imprevisto.

**Toque no selo de status** na linha para abrir o menu e avançar em um toque — sem precisar
abrir a encomenda inteira.

## Copiar código e rastrear

Na própria linha da tabela você tem dois atalhos:

- **Copiar código** — copia o rastreio para a área de transferência (para colar onde quiser).
- **Rastrear** — abre a página de acompanhamento:
  - Se você informou um **link de rastreio**, ele tem prioridade.
  - Senão, o app monta o endereço da **transportadora** escolhida.
  - Se a transportadora não tiver página conhecida, faz uma **busca do código na web**.

## Exemplos de preenchimento

- **Compra nos Correios** → transportadora Correios, cole o código `AA123456789BR`, status
  "Postado". Toque em **Rastrear** para ver o trajeto.
- **Pedido internacional (AliExpress)** → loja AliExpress, transportadora AliExpress, previsão
  de entrega mais longa; acompanhe o status até "Entregue".
- **Presente que não pode atrasar** → dê uma **cor** de destaque e acompanhe a previsão (a data
  fica em vermelho se passar sem ter entregue).

## Dicas para explorar o máximo

- **"X a caminho":** o cabeçalho mostra quantas encomendas estão em trânsito ou saíram para
  entrega — seu resumo do dia.
- **Busca e filtros:** filtre por status (ex.: só as **em andamento**) e busque por produto,
  loja ou código.
- **Ordenação inteligente:** problemas e entregas de hoje sobem para o topo; as já entregues
  ficam por último.
- **Tutorial rápido:** toque no botão **?** no cabeçalho para rever o mini-tutorial da seção a
  qualquer momento.
- **Tudo offline:** o rastreamento é manual e sincroniza entre seus dispositivos — não depende
  de API de transportadora nem de internet para funcionar.

::: info Relacionado
Para o **valor** das suas compras no orçamento, veja **[Finanças](/secoes/financas)**. Para o
que você ainda quer comprar, use a **[Lista de Desejos](/secoes/desejos)**.
:::
