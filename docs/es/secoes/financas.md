# 💰 Finanzas

Donde controlas lo que **entra** y lo que **sale** cada mes: cuentas por pagar, ingresos por
recibir, el saldo del periodo y una vista del año entero. Todo con recordatorios, recurrencia
y exportación a hoja de cálculo.

::: tip 📷 Captura sugerida
La pestaña **Gastos** con el resumen del mes arriba y algunos apuntes →
`docs/public/img/financas-despesas.png`.
:::

## Qué es

Un control de finanzas mensual organizado en **cuatro pestañas**:

| Pestaña | Para qué |
|---------|----------|
| **Gastos** | Cuentas por pagar del mes, con categoría, vencimiento y estado (pagado/pendiente/atrasado). |
| **Ingresos** | Lo que esperas recibir (salario, freelance, alquiler…), con estado recibido/previsto. |
| **Balance** | Entradas × salidas del mes, saldo, gráfico comparativo y un extracto con saldo acumulado. |
| **Año** | Los 12 meses de una vez, para ver el año entero. |

Arriba te mueves entre los **meses** (‹ y ›) y ves los totales del periodo.

## Para qué sirve

- No olvidar ninguna cuenta — cada gasto genera un **recordatorio** antes del vencimiento.
- Saber de un vistazo cuánto ya está **pagado**, cuánto sigue **pendiente** y qué está
  **atrasado**.
- Seguir el **saldo** (ingresos − gastos) y el extracto del mes.
- Registrar cuentas e ingresos que se repiten, sin volver a escribirlos cada mes.

## Cómo usarla (paso a paso)

### Registrar un gasto

1. En la pestaña **Gastos**, toca **+**.
2. Rellena:
   - **Título** — p. ej. "Factura de luz".
   - **Importe** — cuánto cuesta.
   - **Categoría** — Vivienda, Transporte, Alimentación, Salud, Educación, Ocio, Servicios u
     Otros (cada una con su color e icono).
   - **Vencimiento** — la fecha en que hay que pagarla.
   - **Recurrencia** — Ninguna, Semanal, Quincenal, Mensual o Anual. Al elegir una frecuencia,
     defines **cuántas veces** repetir (p. ej. 12 cuotas).
   - **Notas** — detalles libres (número de factura, observación…).
3. **Guarda**. Si marcas recurrencia, la app crea todas las cuotas de una vez.
4. Cuando pagues, toca el **círculo de la derecha** del apunte para marcarlo como **pagado** —
   se registra la fecha de pago.

### Registrar un ingreso

Igual que un gasto, en la pestaña **Ingresos**: título, importe, **categoría** (Salario,
Freelance, Inversiones, Alquiler, Ventas, Otros), **fecha de cobro** y recurrencia. Marca el
círculo cuando lo **recibas**.

::: tip 📷 Captura sugerida
El formulario de nuevo gasto abierto, mostrando categoría y recurrencia →
`docs/public/img/financas-nova-despesa.png`.
:::

## Recurrencia y edición en serie

- Al crear un apunte recurrente, eliges **cuántas veces** se repite — la app genera todas las
  ocasiones (p. ej. un préstamo en 24 cuotas).
- Al **editar** o **eliminar** una ocasión de una serie, la app pregunta si el cambio vale
  **solo para esta** o para **esta y las futuras** — las ocasiones pasadas quedan intactas.
- La **fecha de pago** es individual: marcar una cuota como pagada no afecta a las demás.

## Ejemplos de uso

- **Alquiler** → categoría Vivienda, importe fijo, vencimiento el día 10, recurrencia
  **Mensual**, 12 veces. Llega un recordatorio antes de cada vencimiento.
- **Salario** → pestaña Ingresos, categoría Salario, recurrencia **Mensual**. Márcalo como
  recibido cuando entre en la cuenta.
- **Compra a plazos** → categoría Otros, recurrencia **Mensual**, número de cuotas = las del
  plan.
- **Suscripción anual** → recurrencia **Anual**.

## Consejos para aprovechar al máximo

- **Estado por colores:** las cuentas atrasadas aparecen en rojo y se suman aparte en el
  resumen, para que priorices.
- **Desglose por categoría:** la pestaña Gastos tiene un desglose que muestra **cuánto** y
  **qué porcentaje** del mes fue a cada categoría, con barras.
- **Balance con saldo acumulado:** la pestaña Balance lista cada movimiento por fecha y muestra
  el saldo corriendo línea a línea.
- **Filtros:** filtra los apuntes por **todos / pendientes / pagados** (o recibidos).
- **Exportar CSV:** el botón de exportar genera una hoja de cálculo del mes (gastos, ingresos o
  balance) — útil para copia de seguridad o para abrir en Excel/Sheets.
- **Vista Año:** usa la pestaña Año para ver la estacionalidad (meses más pesados, pagas
  extra, etc.).

::: info Relacionado
Los indicadores de **signo de moneda** en la **[Agenda](/es/secoes/agenda)** vienen de aquí:
muestran, en el calendario, los días con cuentas o ingresos.
:::
