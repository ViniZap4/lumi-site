<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Vistas: Kanban, Canvas, tablas</h1>
<p class="lede">Toda nota se abre en <strong>Reading</strong> (lectura), <strong>Live</strong> (edición con vista previa en la línea) o <strong>Source</strong> (fuente), con la vista previa lado a lado (<kbd>Space</kbd> <kbd>p</kbd>). Los tableros y los canvas son vistas registradas sobre el mismo archivo, siempre con un camino de vuelta a Source.</p>

<div class="callout tip"><span class="t">Una regla para todas las vistas</span>Todo cambio se convierte en una edición mínima del texto, nunca en “reemplazar todo”, y cada gesto es un paso de deshacer. Por eso dos personas pueden mover cosas en el mismo tablero al mismo tiempo.</div>

<h2>Kanban</h2>
<p>Una nota con <code>kanban-plugin: board</code> en el frontmatter se abre como tablero: cada <code>## Título</code> es una columna, cada <code>- [ ]</code> es una tarjeta. Es el formato del plugin Kanban de Obsidian (<a href="/es/docs/arquivos">ejemplo</a>). Terminado es una columna: llevar la tarjeta a <code>**Complete**</code> marca el <code>[x]</code>.</p>
<p>Modos: lectura (por defecto; mover y completar siguen funcionando), edición y Source. Filtros <strong>Due soon</strong> (por vencer) y <strong>Overdue</strong> (vencidas) y una vista de <strong>Calendar</strong> (calendario), donde soltar una tarjeta en un día cambia su fecha.</p>
<KeyTable caption="Tablero en lectura" rows={[
  ['j / k / Tab', 'pasar de tarjeta en tarjeta'],
  ['H / L / J', 'mover la tarjeta', 'hacia arriba es Shift-↑, porque K es la vista previa'],
  ['x / g t', 'completar'],
  ['o', 'abrir al lado'],
  ['g S', 'elegir el estado de la tarea'],
  ['i / e', 'editar'],
]} />
<KeyTable caption="Tablero en edición" rows={[
  ['h / l · j / k', 'columna · tarjeta'],
  ['H J K L', 'mover la tarjeta', 'aquí la vista previa es g h'],
  ['a / o / O', 'tarjeta nueva al final / debajo / encima'],
  ['A', 'columna nueva'],
  ['Enter / i', 'editar la tarjeta'],
  ['d d', 'borrar la tarjeta (confirma en la línea)'],
  ['r · < >', 'renombrar · mover la columna'],
  ['/', 'filtrar el tablero'],
  ['u / Ctrl-r', 'deshacer / rehacer'],
  ['Esc', 'volver a lectura'],
]} />

<h2>Canvas</h2>
<p>Los archivos <code>.canvas</code> son JSON Canvas 1.0, el mismo formato de Obsidian: nodos de texto, archivo, enlace y grupo, y aristas entre ellos. Un nodo de archivo puede mostrar solo un fragmento (<code>#Título</code> o <code>#^id</code>). La web y la Mac editan; la terminal dibuja el canvas solo para lectura.</p>
<KeyTable rows={[
  ['Tab / Shift-Tab', 'nodo siguiente / anterior'],
  ['h j k l', 'ir al nodo en esa dirección (sin selección, mueve la vista)'],
  ['+ / _', 'acercar / alejar', 'también z i y z o; - nunca hace zoom: es el explorador'],
  ['0', 'encuadrar todo', 'también z f'],
  ['g f', 'abrir el archivo del nodo'],
  ['a t / a f / a l / a g', 'nodo nuevo de texto / archivo / enlace / grupo', 'edición, web y Mac'],
  ['H J K L', 'empujar el nodo', 'cuadrícula de 20 unidades; Alt lo suelta'],
  ['c 1 … c 6 / c 0', 'color del nodo'],
  ['d d', 'borrar el nodo'],
]} />
<p>Los nodos nuevos aparecen con un leve resorte; las aristas se dibujan desde el origen. Un canvas se puede organizar como <strong>Timeline</strong> (línea de tiempo) según las fechas de los nodos.</p>

<h2>Tablas</h2>
<p>Las tablas GFM se realinean solas con <kbd>Tab</kbd> y <kbd>Enter</kbd> y se convierten en una cuadrícula editable en Live y Reading (web y Mac, libros con permiso de escritura). En modo normal, dentro de una tabla, <kbd>Space</kbd> <kbd>|</kbd> abre el grupo de comandos:</p>
<KeyTable rows={[
  ['o / O', 'fila debajo / encima'],
  ['d / y', 'borrar / duplicar la fila'],
  ['j / k', 'mover la fila'],
  ['a / i', 'columna a la derecha / a la izquierda'],
  ['D', 'borrar la columna'],
  ['h / l', 'mover la columna'],
  ['< = >', 'alinear a la izquierda / centro / derecha'],
  ['s / S', 'ordenar ascendente / descendente', 'números y acentos según la convención pt-BR'],
  ['f', 'formatear la tabla'],
]} />

<h2>Zen</h2>
<p><kbd>Space</kbd> <kbd>z</kbd> (o <code>:zen</code>, o ⌃⌘Z en la Mac) oculta todo lo que no es la página. Las excepciones (offline, pending, conflicto, error) siguen visibles en una esquina. En la Mac, la esquina superior izquierda muestra los botones de la ventana. Se guarda por equipo.</p>
