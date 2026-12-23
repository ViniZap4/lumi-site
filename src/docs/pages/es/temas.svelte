<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Temas</h1>
<p class="lede">La web, la Mac, la terminal y el panel de admin usan el mismo catálogo: 73 temas, con los mismos nombres y colores. También puedes traer el tuyo en un archivo.</p>

<h2>El catálogo</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Familia</th><th>Qué tiene</th></tr></thead>
  <tbody>
    <tr><td>Lumi lights (luces de lumi)</td><td class="wrap">13 temas propios: Lumi Night, Lumi Day, Oil Lamp, Firefly, Sea Breeze…</td></tr>
    <tr><td>Accessibility (accesibilidad)</td><td class="wrap">4: alto contraste y colores seguros, en versión noche y día</td></tr>
    <tr><td>Pride (orgullo)</td><td class="wrap">26: cada bandera en versión noche y día</td></tr>
    <tr><td>Classics (clásicos)</td><td class="wrap">30: Tokyo Night, Catppuccin, Dracula, Gruvbox, Nord, Rosé Pine, Solarized…</td></tr>
  </tbody>
</table></div>
<p>Los colores seguros se revisaron con una simulación de daltonismo, todavía no con personas daltónicas. Este sitio usa el mismo catálogo: abre el selector en la parte superior de la página.</p>

<h2>Elegir</h2>
<p>El tema oscuro y el tema claro son dos elecciones. El modo dice cuál vale: oscuro, claro o el del sistema.</p>
<p>En la web:</p>
<KeyTable rows={[
  ['j / k', 'recorrer la lista'],
  ['/', 'filtrar por nombre'],
  ['Enter', 'usar el tema'],
]} />
<ul>
  <li><strong>Web:</strong> Settings → Appearance (ajustes → apariencia). La elección queda en el navegador.</li>
  <li><strong>Mac:</strong> en los ajustes de apariencia, abre la lista. Escribe para filtrar y muévete con las flechas.</li>
  <li><strong>Terminal:</strong> en la fila del tema, en los ajustes de apariencia, o desde la barra de comandos.</li>
</ul>

<h2>Traer el tuyo</h2>
<p>Un tema es un archivo YAML pequeño. Bastan tres colores; lumi calcula los demás.</p>
<pre>lumi-theme: 1
name: Pitanga
colors:
  background: "#1b1416"
  text: "#f0e4e1"
  primary: "#ff7a6b"</pre>
<ul>
  <li><strong>Mac y terminal:</strong> guárdalo en <code>~/.config/lumi/themes/pitanga.yaml</code>. Los dos leen la misma carpeta, y un cambio guardado aparece al instante.</li>
  <li><strong>Web:</strong> en el selector, usa “Add theme…” (agregar tema) o suelta el archivo ahí. Ves el tema antes de guardarlo. Queda solo en ese navegador.</li>
  <li>Si un color resulta difícil de leer, lumi lo corrige al dibujar. Tu archivo no cambia.</li>
  <li>Un libro nunca cambia tu tema.</li>
</ul>

<h2>Importar de otros programas</h2>
<p>La web y la Mac también leen temas de iTerm, Alacritty, base16 y base24, y VS Code. Nada sale del equipo.</p>

<h2>En la terminal</h2>
<pre>lumi theme list                    <span class="c"># todos, con los tuyos</span>
lumi theme check pitanga.yaml      <span class="c"># dice qué está mal</span>
lumi theme export dracula          <span class="c"># un punto de partida</span>
lumi theme credits                 <span class="c"># de dónde vienen los clásicos</span></pre>
