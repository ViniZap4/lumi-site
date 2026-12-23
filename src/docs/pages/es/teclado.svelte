<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
  import Figure from '../../../diagrams/Figure.svelte';
  import KeymapMap from '../../../diagrams/KeymapMap.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Teclado</h1>
<p class="lede">La web, la Mac y la terminal usan <strong>un</strong> solo mapa de teclas. Vive en la spec (<code>spec/vectors/keymap/bindings.json</code>) y genera la ayuda, la leyenda y la columna de teclas de la paleta. Cambiar una tecla en un cliente es cambiarla en los tres.</p>

<Figure caption="Un archivo, tres clientes. El panel de Space solo aparece si dudas.">
  <KeymapMap />
</Figure>

<h2>El líder: Space</h2>
<ul>
  <li><kbd>Space</kbd> es el líder en todas partes, incluso en el modo normal del editor (un <code>let mapleader</code> en tu <code>.vimrc</code> sigue ganando).</li>
  <li><kbd>Space</kbd> <kbd>Space</kbd> abre la paleta. En la web y en la Mac, <kbd>⌘K</kbd> también.</li>
  <li><kbd>Space</kbd> <kbd>;</kbd> abre la línea de comandos de lumi. <kbd>:</kbd> es solo de vim; dentro del editor conserva <code>:explore</code>, <code>:zen</code>, <code>:vsplit</code>, <code>:settings</code>.</li>
  <li>Después de un prefijo (<kbd>Space</kbd>, <kbd>g</kbd>, <kbd>z</kbd>, <kbd>Ctrl-w</kbd>, <kbd>[</kbd>, <kbd>]</kbd>…), si la siguiente tecla no llega en <strong>400 ms</strong>, aparece un panel con hasta 4 grupos de 8 elementos, todos clicables. Quien teclea rápido nunca lo ve. <kbd>Esc</kbd> lo cierra y descarta el prefijo.</li>
  <li>Los conteos también funcionan en tableros y canvas: <kbd>5</kbd><kbd>j</kbd>, <kbd>2</kbd><kbd>L</kbd>.</li>
</ul>

<h2>Pistas: f</h2>
<p><kbd>f</kbd> (y <kbd>F</kbd>) etiquetan todo lo que se puede clicar en la pantalla; escribe la etiqueta para hacer clic. Funciona en el explorador, en la lectura, en la vista previa, en tableros, canvas, Home, el calendario y los proyectos. En la terminal, por ahora, en Home, el calendario y la vista de proyecto.</p>

<h2>Global</h2>
<KeyTable rows={[
  ['Space Space', 'paleta de comandos', '⌘K en la web y en la Mac'],
  ['Space ;', 'línea de comandos de lumi'],
  ['?', 'ayuda; Space ? busca en el mapa (:keys)'],
  [',', 'ajustes'],
  ['- / Space e', 'explorador'],
  ['g b', 'libros'],
  ['[ / ]', 'libro anterior / siguiente'],
  ['g 1 … g 9', 'ir al libro n', '⌃⌘1… en la web y en la Mac'],
  ['g s', 'sincronización y actividad'],
  ['Space g h', 'Home (inicio)'],
  ['Space u', 'cambiar de cuenta', 'solo en la web'],
  ['Space b', 'configuración del libro', 'solo en la web'],
  ['Space z', 'modo zen'],
  ['Space f f / f g / f b / f t', 'buscar nota / texto / libro / etiqueta'],
  ['Space n n / n c / n k', 'nota / canvas / tablero nuevos'],
  ['Space n d / n t', 'nota de hoy / a partir de una plantilla'],
  ['Space d a / d c', 'agenda / calendario'],
  ['Space P …', 'proyectos (consulta Proyectos)'],
  ['Space a …', 'IA', 'oculto con la IA desactivada'],
]} />

<h2>Editor</h2>
<p>El editor es vim (CodeMirror en la web, un motor nativo en la Mac con registros, macros, repetición con <kbd>.</kbd>, objetos de texto y un subconjunto seguro del <code>.vimrc</code>). La terminal también tiene su propio editor vim, y puede usar tu <code>$EDITOR</code>. Teclas de lumi dentro del editor:</p>
<KeyTable rows={[
  ['K', 'vista previa del enlace'],
  ['g f', 'seguir el enlace'],
  ['g t / Space t t', 'marcar la tarea'],
  ['g S', 'elegir el estado de la tarea'],
  ['Space t n', 'convertir la tarea en nota'],
  ['Space i t', 'insertar plantilla'],
  ['Space p', 'vista previa lado a lado'],
  ['Space y h / y b', 'copiar enlace al título / al bloque', 'web y Mac'],
  ['] ] / [ [', 'título siguiente / anterior; ]1 … ]6 por nivel'],
  ['] t / [ t', 'tareas abiertas; ]x la siguiente hecha'],
  ['] l · ] c', 'enlaces · callouts'],
  ['g > / g <', 'bajar / subir el nivel del título, sangrar lista'],
]} />
<p>Objetos de texto de markdown: <code>ih ah</code> (sección), <code>il al</code> (enlace), <code>ic ac</code> (código), <code>ik ak</code>, <code>iq aq</code> (cita), <code>i| a|</code> (celda), <code>if af</code>.</p>

<h2>Lectura y vista previa</h2>
<KeyTable rows={[
  ['j / k', 'desplazar una línea'],
  ['d / u · Ctrl-d / Ctrl-u', 'media página'],
  ['Ctrl-f / Ctrl-b', 'página'],
  ['g g / G', 'inicio / final'],
  ['i / e', 'editar'],
  ['H / L', 'nota anterior / siguiente', 'web y Mac'],
  ['q', 'cerrar el panel'],
]} />

<h3>Leer con foco</h3>
<p>En la web, <kbd>Space</kbd> <kbd>v</kbd> <kbd>r</kbd> lee la nota a tu ritmo, con un tramo iluminado a la vez. <kbd>Space</kbd> pausa, <kbd>j</kbd>/<kbd>k</kbd> pasan de frase, <kbd>+</kbd>/<kbd>-</kbd> cambian la velocidad y <kbd>Esc</kbd> sale.</p>

<h2>Excepciones deliberadas</h2>
<ul>
  <li>En tableros y canvas en edición, <kbd>H</kbd> <kbd>J</kbd> <kbd>K</kbd> <kbd>L</kbd> mueven; la vista previa pasa a <kbd>g</kbd> <kbd>h</kbd>.</li>
  <li><kbd>x</kbd> completa en el tablero y corta en el canvas; <kbd>g</kbd> <kbd>t</kbd> marca en todas partes.</li>
  <li><kbd>d</kbd>/<kbd>u</kbd> desplazan media página en la lectura y son operador/deshacer en lo demás.</li>
  <li><kbd>[</kbd>/<kbd>]</kbd> cambian de libro en el explorador y en la lectura, pero son movimientos en el editor y en la vista previa.</li>
  <li>Los atajos con ⌘ solo existen en la web y en la Mac.</li>
  <li>En la terminal, el lector y la vista previa son buffers vim de solo lectura; el canvas no tiene modo de edición.</li>
  <li>En la vista de proyecto, <kbd>1</kbd>…<kbd>6</kbd> eligen la pestaña y <kbd>:</kbd> abre la línea de comandos de lumi.</li>
</ul>
