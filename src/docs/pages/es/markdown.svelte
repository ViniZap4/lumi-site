<h1 id="doc-title" tabindex="-1">Markdown (LFM)</h1>
<p class="lede">lumi fija un dialecto, el <strong>LFM 1.4</strong>: CommonMark 0.31.2, más las extensiones de GFM (tablas, tareas, tachado, autolinks), más las convenciones de Obsidian. Todo renderizador (web, Mac, terminal) se traduce al mismo árbol y pasa los mismos vectores de prueba.</p>

<h2>Frontmatter</h2>
<pre>---
id: lanzamiento-de-la-v1
title: Lanzamiento de la v1
created_at: 2026-12-01T10:00:00-03:00
updated_at: 2026-12-04T19:32:00-03:00
tags:
  - lanzamiento
---</pre>
<ul>
  <li>El archivo empieza exactamente con <code>---</code> y el bloque cierra en el siguiente <code>---</code>. Sin frontmatter también vale: lumi conserva el formato del archivo al guardar.</li>
  <li><code>id</code> y <code>created_at</code> nunca cambian.</li>
  <li>Claves con significado: <code>kanban-plugin</code> (tablero), <code>lumi</code> (rol en el proyecto), <code>lumi-view: table</code> (tabla sobre la carpeta), fechas (<code>due</code>, <code>scheduled</code>, <code>start</code>, <code>end</code>, <code>remind</code>, <code>recurrence</code>), <code>publish</code>.</li>
</ul>

<h2>Saltos de línea</h2>
<p>Un salto simple dentro de un párrafo se convierte en salto de línea, como en Obsidian (en GitHub, no).</p>

<h2>Sintaxis</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Qué</th><th>Escribe</th></tr></thead>
  <tbody>
    <tr><td>Enlace a nota</td><td class="wrap"><code>[[nota]]</code>, <code>[[nota|alias]]</code>, <code>[[nota#Título]]</code>, <code>[[#Título]]</code>, <code>[[nota#^id]]</code></td></tr>
    <tr><td>Enlace que escribe lumi</td><td class="wrap"><code>[Texto](&lt;carpeta/nota.md#Título&gt;)</code> (por defecto) o wikilink, en el ajuste “Link format” (formato de los enlaces)</td></tr>
    <tr><td>Imagen, video, audio, PDF</td><td class="wrap"><code>![[foto.png]]</code>, <code>![[clase.mp4]]</code>, <code>![[sonido.mp3]]</code>, <code>![[manual.pdf#page=3]]</code></td></tr>
    <tr><td>Tamaño y alineación</td><td class="wrap"><code>![[foto.png|400|center]]</code>, <code>![[clase.mp4|640x360|left]]</code>; la alineación es una extensión de lumi</td></tr>
    <tr><td>YouTube, Vimeo</td><td class="wrap"><code>![](https://youtu.be/…)</code> solo en la línea</td></tr>
    <tr><td>Transclusión</td><td class="wrap"><code>![[nota]]</code>, <code>![[nota#Título]]</code>, <code>![[nota#^id]]</code>: hasta 3 niveles, 20 por nota, solo en el mismo libro</td></tr>
    <tr><td>Id de bloque</td><td class="wrap"><code>Párrafo importante ^resumen</code></td></tr>
    <tr><td>Callout</td><td class="wrap"><code>&gt; [!tip]+ Título</code>; <code>+</code> abre, <code>-</code> cierra</td></tr>
    <tr><td>Tarea</td><td class="wrap"><code>- [ ]</code>, <code>- [x]</code>, <code>- [/]</code>, <code>- [x!]</code> (<a href="/es/docs/projetos">estados</a>)</td></tr>
    <tr><td>Resaltado</td><td class="wrap"><code>==resaltado==</code></td></tr>
    <tr><td>Nota al pie</td><td class="wrap"><code>texto[^1]</code> y <code>[^1]: la nota</code></td></tr>
    <tr><td>Etiqueta</td><td class="wrap"><code>#proyecto/lumi</code>; <code>#123</code> no es etiqueta</td></tr>
    <tr><td>Matemáticas</td><td class="wrap"><code>$x^2$</code>, <code>$$…$$</code> o un bloque <code>```math</code></td></tr>
    <tr><td>Diagrama</td><td class="wrap">bloque <code>```mermaid</code></td></tr>
    <tr><td>HTML</td><td class="wrap"><code>&lt;kbd&gt;</code>, <code>&lt;br&gt;</code>; las demás etiquetas se desenvuelven, <code>&lt;script&gt;</code> y <code>&lt;style&gt;</code> desaparecen</td></tr>
  </tbody>
</table></div>

<h3>Callouts</h3>
<p>Doce tipos: <code>note abstract info todo tip success question warning danger example quote comment</code>, con los alias de Obsidian (<code>tldr</code>, <code>hint</code>, <code>check</code>, <code>faq</code>, <code>caution</code>, <code>bug</code>, <code>cite</code>…). Cualquier otro tipo se convierte en <code>note</code>. Los callouts se pueden anidar y pueden ir dentro de listas.</p>

<h2>Reservado para después</h2>
<p>Estas formas están reservadas y hoy aparecen como texto o código:</p>
<ul>
  <li><code>clave:: valor</code> en una línea y <code>[clave:: valor]</code> dentro de ella (campos al estilo Dataview).</li>
  <li>Bloques <code>```lumi</code> (consultas y vistas) y expresiones <code>`= expr`</code>.</li>
  <li><code>@&#123;AAAA-MM-DD&#125;</code> y <code>@persona</code> en la prosa. (En tareas y tarjetas, <code>@&#123;…&#125;</code> y <code>[due:: …]</code> ya son fechas.)</li>
</ul>
<p>Fuera de LFM: listas de definición, comentarios <code>%%…%%</code> de Obsidian y atributos HTML.</p>
