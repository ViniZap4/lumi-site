<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Explorador y paneles</h1>
<p class="lede">No hay barra lateral ni pantalla de archivos. La navegación es <strong>solo</strong> el explorador flotante: columnas al estilo yazi (carpeta superior, carpeta actual, vista previa) en un panel que aparece sobre la nota y desaparece cuando abres algo.</p>

<h2>Abrir</h2>
<p><kbd>-</kbd>, <kbd>Space</kbd> <kbd>e</kbd>, <code>:explore</code>, el botón de la esquina o la paleta. En pantallas angostas se convierte en una hoja de altura completa; en la terminal, en un recuadro con borde.</p>
<p>Al abrir un libro, lumi sigue el ajuste “When opening a book” (al abrir un libro, por equipo): el explorador en la raíz (por defecto), en la carpeta de la última nota, o la última nota en el mismo estado, con las divisiones, el modo de cada panel y el desplazamiento.</p>

<h2>Teclas del explorador</h2>
<KeyTable rows={[
  ['j / k', 'bajar / subir (acepta conteo: 5j)'],
  ['g g / G', 'inicio / final'],
  ['l / Enter', 'abrir la carpeta o la nota'],
  ['h / -', 'carpeta superior'],
  ['H / L', 'carpeta anterior / siguiente'],
  ['~', 'raíz del libro', 'también g h y z h'],
  ['Ctrl-v / Ctrl-s', 'abrir en una división vertical / horizontal'],
  ['/', 'filtrar; n / N siguiente y anterior'],
  ['a', 'nota nueva', 'carpeta/nombre crea carpetas; nombre.canvas crea un canvas'],
  ['r', 'renombrar o mover', 'actualiza los enlaces que apuntan a la nota, en un solo changeset'],
  ['d', 'borrar, con confirmación en la misma línea'],
  ['y / p', 'duplicar / pegar archivos (como en yazi)'],
  ['.', 'mostrar ocultos'],
  ['q / Esc', 'volver / cerrar'],
]} />

<h2>Divisiones</h2>
<KeyTable rows={[
  ['Ctrl-w v / Ctrl-w s', 'dividir en vertical / horizontal', ':vsplit [nota] y :split [nota]'],
  ['Ctrl-h Ctrl-j Ctrl-k Ctrl-l', 'ir al panel en esa dirección'],
  ['Ctrl-w w / Ctrl-w p', 'panel siguiente / panel anterior'],
  ['Ctrl-w q', 'cerrar el panel'],
  ['Ctrl-w o', 'solo este panel'],
  ['Ctrl-w =', 'igualar tamaños'],
  ['Ctrl-w z', 'zoom del panel; vuelve al diseño exacto'],
]} />
<p>El diseño se recuerda por libro y por equipo. Con el mouse: arrastra una fila del explorador hasta el borde de un panel para dividir ahí.</p>

<h3>Paneles de otros libros</h3>
<p>Desde Home (Today, Recent) o desde el calendario con “All books” (todos los libros), <kbd>o</kbd>, <kbd>Ctrl-v</kbd> o ⌘/Ctrl-clic abren la nota de otro libro en una división, sin cambiar el libro abierto. El panel muestra el libro en el título, y todo en él (sesión, enlaces, tareas, solo lectura) usa el libro del panel. No existe en la terminal, que no tiene paneles.</p>

<h2>Enlaces y vista previa</h2>
<KeyTable rows={[
  ['g f / Enter', 'seguir el enlace aquí'],
  ['Ctrl-w f', 'abrir en una división vertical', '⌘/Ctrl-clic hace lo mismo'],
  ['Ctrl-w F', 'abrir en una división horizontal'],
  ['K', 'tarjeta de vista previa del enlace', 'también aparece tras 350 ms con el mouse sobre el enlace'],
]} />
<p>La tarjeta muestra la nota renderizada (las primeras ~40 líneas, con desplazamiento), la carpeta y cuándo cambió. Los enlaces a un título o bloque muestran solo ese fragmento. Los enlaces externos muestran la URL, sin consultar nada en el sitio.</p>

<h2>Inicio</h2>
<p>Abrir lumi te lleva a <strong>Home</strong> (inicio): Today, Recent, Books y Actions (hoy, recientes, libros y acciones; <kbd>Tab</kbd> pasa de una sección a otra). <kbd>Space</kbd> <kbd>g</kbd> <kbd>h</kbd> o <code>:inicio</code> vuelven a él.</p>

<h2>Enlaces profundos</h2>
<ul>
  <li>Web: <code>/#/b/&lt;libro&gt;/n/&lt;nota&gt;</code>.</li>
  <li>Mac: <code>lumi://open?…</code>, validado al pie de la letra; nunca agrega cuentas ni servidores por su cuenta.</li>
  <li>Terminal: <code>lumi open [libro[/nota]]</code> abre la app de Mac, o la web en los demás sistemas (<code>--web</code> fuerza la web).</li>
</ul>
