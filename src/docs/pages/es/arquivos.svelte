<h1 id="doc-title" tabindex="-1">Archivos Kanban y Canvas</h1>
<p class="lede">Los tableros y los canvas no tienen un formato propio de lumi: son los formatos que Obsidian ya usa, así que los mismos archivos se abren en los dos.</p>

<h2>Tablero Kanban</h2>
<pre>---
kanban-plugin: board
---

## Por hacer

- [ ] Grabar el video de la demo @&#123;2026-12-12&#125;
- [ ] Escribir el anuncio 📅 2026-12-10 (@2026-12-10 09:00)

## Haciendo

- [ ] Revisar las docs
	Las líneas anidadas pertenecen a la tarjeta.

## **Complete**

- [x] Cerrar la lista de cambios</pre>
<ul>
  <li><code>kanban-plugin: board</code> (o <code>basic</code>) hace que la nota se abra como tablero.</li>
  <li>Cada <code>## Título</code> es una columna; cada elemento de tarea es una tarjeta.</li>
  <li>Lo terminado es la columna: mover a <code>**Complete**</code> marca el <code>[x]</code>, sacarla de ahí lo desmarca. Las casillas quedan ocultas, a menos que actives “Show complete checkbox” (mostrar casilla de terminar; guarda <code>"show-checkboxes": true</code>, que Obsidian también respeta).</li>
  <li>El bloque <code>%% kanban:settings … %%</code> del plugin, al final del archivo, se conserva.</li>
  <li>Las tarjetas muestran vencimiento, programado, inicio, recordatorio, repetición y prioridad leídos de los <a href="/es/docs/datas">tokens de fecha</a>. <code>lumi-wip</code> en el frontmatter da límites por columna (avisan, no bloquean).</li>
</ul>

<h2>Canvas</h2>
<pre>&#123;
  "nodes": [
    &#123;"id": "a1", "type": "text", "text": "Idea 📅 2026-12-10",
     "x": 0, "y": 0, "width": 240, "height": 120&#125;,
    &#123;"id": "b2", "type": "file", "file": "Notas/Plan.md", "subpath": "#Objetivos",
     "x": 320, "y": 0, "width": 300, "height": 200, "color": "4"&#125;
  ],
  "edges": [
    &#123;"id": "e1", "fromNode": "a1", "fromSide": "right",
     "toNode": "b2", "toSide": "left", "label": "detalla"&#125;
  ]
&#125;</pre>
<ul>
  <li>JSON Canvas 1.0 (<a href="https://jsoncanvas.org" target="_blank" rel="noopener">jsoncanvas.org</a>), archivos <code>.canvas</code>, sin frontmatter.</li>
  <li>Nodos <code>text</code>, <code>file</code>, <code>link</code> y <code>group</code>, con posición, tamaño y color. Aristas con origen, destino, lados, etiqueta y color.</li>
  <li>Un nodo de archivo con <code>subpath</code> (<code>#Título</code> o <code>#^id</code>) muestra solo ese fragmento.</li>
  <li>El canvas se sincroniza como texto JSON con diffs mínimos, así que dos personas pueden editarlo al mismo tiempo. Se tolera una coma faltante entre objetos de un array.</li>
</ul>

<h2>Tabla sobre una carpeta</h2>
<pre>---
lumi-view: table
columns: [title, status, assignee, due]
---</pre>
<p>Una nota así muestra una tabla, de solo lectura, con el frontmatter de las notas de la carpeta. Sin <code>columns</code>, muestra <code>title, status, tags, updated_at</code>.</p>
