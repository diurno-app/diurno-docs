# 💰 Finanças

Onde você controla o que **entra** e o que **sai** a cada mês: contas a pagar, receitas a
receber, o saldo do período e uma visão do ano inteiro. Tudo com lembretes, recorrência e
exportação para planilha.

::: tip 📷 Captura sugerida
Aba **Despesas** com o resumo do mês no topo e alguns lançamentos →
`docs/public/img/financas-despesas.png`.
:::

## O que é

Um controle financeiro mensal organizado em **quatro abas**:

| Aba | Para quê |
|-----|----------|
| **Despesas** | Contas a pagar do mês, com categoria, vencimento e status (pago/pendente/atrasado). |
| **Receitas** | O que você tem a receber (salário, freelance, aluguel…), com status recebido/previsto. |
| **Balanço** | Entradas × saídas do mês, saldo, gráfico comparativo e extrato com saldo acumulado. |
| **Ano** | Visão dos 12 meses de uma vez, para enxergar o ano inteiro. |

No topo você navega entre os **meses** (‹ e ›) e vê os totais do período.

## Para que serve

- Não esquecer nenhuma conta — cada despesa gera um **lembrete** antes do vencimento.
- Saber de relance quanto já foi **pago**, quanto ainda está **pendente** e o que está **atrasado**.
- Acompanhar o **saldo** (receitas − despesas) e o extrato do mês.
- Lançar contas e receitas que se repetem, sem redigitar todo mês.

## Como usar (passo a passo)

### Lançar uma despesa

1. Na aba **Despesas**, toque em **+**.
2. Preencha:
   - **Título** — ex.: "Conta de luz".
   - **Valor** — o quanto custa.
   - **Categoria** — Moradia, Transporte, Alimentação, Saúde, Educação, Lazer, Contas ou
     Outros (cada uma tem cor e ícone próprios).
   - **Vencimento** — a data em que precisa ser paga.
   - **Recorrência** — Nenhuma, Semanal, Quinzenal, Mensal ou Anual. Ao escolher uma
     frequência, você define **quantas vezes** repetir (ex.: 12 parcelas).
   - **Anotações** — detalhes livres (nº do boleto, observação…).
3. **Salve**. Se marcar recorrência, o app cria todas as parcelas de uma vez.
4. Quando pagar, toque no **círculo à direita** do lançamento para marcar como **pago** — a
   data de pagamento é registrada.

### Lançar uma receita

Igual à despesa, na aba **Receitas**: título, valor, **categoria** (Salário, Freelance,
Investimentos, Aluguel, Vendas, Outros), **data de recebimento** e recorrência. Marque o
círculo quando **receber**.

::: tip 📷 Captura sugerida
Formulário de nova despesa aberto, mostrando categoria e recorrência →
`docs/public/img/financas-nova-despesa.png`.
:::

## Recorrência e edição em série

- Ao criar um lançamento recorrente, você escolhe **de quantas em quantas** vezes ele se
  repete — o app gera todas as ocorrências (ex.: um financiamento em 24 parcelas).
- Ao **editar** ou **excluir** uma ocorrência de uma série, o app pergunta se a mudança vale
  **só para esta** ou para **esta e as futuras** — as ocorrências passadas ficam intactas.
- A **data de pagamento** é individual: marcar uma parcela como paga não afeta as outras.

## Exemplos de preenchimento

- **Aluguel** → categoria Moradia, valor fixo, vencimento dia 10, recorrência **Mensal**,
  12 vezes. Lembrete chega antes de cada vencimento.
- **Salário** → aba Receitas, categoria Salário, recorrência **Mensal**. Marque como
  recebido quando cair na conta.
- **Compra parcelada** → categoria Outros, recorrência **Mensal**, número de parcelas =
  quantidade do parcelamento.
- **Assinatura anual** → recorrência **Anual**.

## Dicas para explorar o máximo

- **Status colorido:** contas atrasadas aparecem em vermelho e são somadas à parte no
  resumo, para você priorizar.
- **Resumo por categoria:** na aba Despesas há um detalhamento que mostra **quanto** e
  **que porcentagem** do mês foi para cada categoria, com barras.
- **Balanço com saldo acumulado:** a aba Balanço lista cada movimento em ordem de data e
  mostra o saldo correndo linha a linha.
- **Filtros:** filtre os lançamentos por **todos / pendentes / pagos** (ou recebidos).
- **Exportar CSV:** o botão de exportar gera uma planilha do mês (despesas, receitas ou
  balanço) — útil para backup ou para abrir no Excel/Sheets.
- **Visão Ano:** use a aba Ano para enxergar sazonalidade (meses mais pesados, 13º etc.).

::: info Relacionado
Os indicadores de **cifrão** na **[Agenda](/secoes/agenda)** vêm daqui: eles mostram, no
calendário, os dias com contas ou receitas.
:::
