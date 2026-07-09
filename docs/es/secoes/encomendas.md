# 📦 Encomiendas

Se acabó buscar el código de seguimiento en el correo. La sección **Encomiendas** reúne, en una
**tabla**, todos tus pedidos y compras online — con el código de seguimiento, el transportista y
el **estado de cada envío**, del pedido a la entrega.

::: tip 📷 Captura sugerida
La tabla de Encomiendas con varios pedidos en distintos estados (etiquetas de color) →
`docs/public/img/encomendas-tabela.png`.
:::

## Qué es

Un **rastreador de pedidos** en forma de tabla. Cada fila es una encomienda con **producto**,
**tienda**, **transportista**, **código de seguimiento** y un **estado de color** que muestra en
qué etapa está el envío. El seguimiento es **manual** (tú defines el estado) — así funciona
**sin conexión** y sin depender de ningún servicio externo.

## Para qué sirve

- Guardar en un solo lugar los códigos de seguimiento de todas tus compras online.
- Ver de un vistazo **qué llegó**, **qué está en camino** y **qué aún no se despachó**.
- Copiar el código y abrir la página del transportista **sin salir del planner**.

## Cómo usarla (paso a paso)

1. Toca **+** para añadir una encomienda.
2. Completa:
   - **Producto** — lo que pediste (ej.: "Zapatillas de correr").
   - **Tienda** — marketplace o sitio (ej.: Amazon, Shopee…).
   - **Transportista** — elige una de las opciones (Correos, DHL, FedEx, AliExpress, Amazon…) o
     **Otro** para escribir el nombre.
   - **Código de seguimiento** y, si quieres, un **enlace de seguimiento** directo.
   - **Estado** y las **fechas** (pedido, entrega estimada y, al llegar, fecha de entrega).
   - Opcional: **importe pagado**, un **color** de realce y **notas**.
3. **Guarda**. La encomienda entra en la tabla, ordenada por urgencia (lo que necesita atención
   primero).
4. A medida que avanza el envío, **actualiza el estado** — en la tabla o editándola.

::: tip 📷 Captura sugerida
El formulario de nueva encomienda, con transportista y estado →
`docs/public/img/encomendas-form.png`.
:::

## Estado del envío

Cada encomienda pasa por una secuencia de estados, cada uno con su **color**:

- **Pedido hecho** — comprado, esperando que la tienda lo despache.
- **Despachado** — el transportista tiene el paquete.
- **En tránsito** — en camino.
- **En reparto** — sale hoy hacia tu dirección.
- **Entregado** — llegó (la fecha de entrega se rellena automáticamente).
- **Problema** — extraviado, devuelto o cualquier imprevisto.

**Toca la etiqueta de estado** en la fila para abrir el menú y avanzar en un toque — sin abrir la
encomienda entera.

## Copiar código y rastrear

En la propia fila de la tabla tienes dos atajos:

- **Copiar código** — copia el número de seguimiento al portapapeles.
- **Rastrear** — abre la página de seguimiento:
  - Si añadiste un **enlace de seguimiento**, tiene prioridad.
  - Si no, la app arma la dirección del **transportista** elegido.
  - Si el transportista no tiene página conocida, hace una **búsqueda del código en la web**.

## Ejemplos de uso

- **Compra nacional** → elige el transportista, pega el código, estado "Despachado". Toca
  **Rastrear** para ver el recorrido.
- **Pedido internacional (AliExpress)** → tienda AliExpress, transportista AliExpress, una
  entrega estimada más larga; sigue el estado hasta "Entregado".
- **Un regalo que no puede tardar** → dale un **color** de realce y vigila la estimación (la
  fecha se pone en rojo si pasa sin haber sido entregada).

## Consejos para aprovechar al máximo

- **"X en camino":** el encabezado muestra cuántas encomiendas están en tránsito o en reparto —
  tu resumen del día.
- **Búsqueda y filtros:** filtra por estado (ej.: solo las que están **en curso**) y busca por
  producto, tienda o código.
- **Orden inteligente:** los problemas y las entregas de hoy suben arriba; las ya entregadas
  quedan al final.
- **Tutorial rápido:** toca el botón **?** en el encabezado para repetir el minitutorial de la
  sección cuando quieras.
- **Todo sin conexión:** el seguimiento es manual y se sincroniza entre tus dispositivos — no
  depende de la API del transportista ni de internet.

::: info Relacionado
Para el **importe** de tus compras en el presupuesto, mira **[Finanzas](/es/secoes/financas)**.
Para lo que aún quieres comprar, usa la **[Lista de deseos](/es/secoes/desejos)**.
:::
