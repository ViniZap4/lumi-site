<h1 id="doc-title" tabindex="-1">Plantillas y carpetas</h1>
<p class="lede">Las plantillas son notas comunes en una carpeta del libro, por defecto <code>Modelos/</code>. Los placeholders son compatibles con Obsidian y un único renderizador sirve a la web, la Mac, la terminal y el servidor.</p>

<h2>Usar</h2>
<ul>
  <li><kbd>Space</kbd> <kbd>n</kbd> <kbd>t</kbd>: nota nueva a partir de una plantilla.</li>
  <li><kbd>Space</kbd> <kbd>i</kbd> <kbd>t</kbd>: insertar una plantilla en el cursor.</li>
  <li><kbd>Space</kbd> <kbd>t</kbd> <kbd>n</kbd>: convertir la tarea bajo el cursor en una nota.</li>
  <li>Terminal: <code>lumi note create … --template M</code>, <code>lumi template list|insert</code>, <code>lumi task promote</code>.</li>
</ul>
<p>Una plantilla puede ser una nota <code>.md</code>, un tablero o un <code>.canvas</code>. El frontmatter de la plantilla se fusiona con el de la nota nueva: el <code>id</code> y las fechas de la plantilla se descartan, las <code>tags</code> se suman.</p>

<h2>Placeholders</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Placeholder</th><th>Se convierte en</th></tr></thead>
  <tbody>
    <tr><td><code>{'{{title}}'}</code></td><td class="wrap">el título escrito</td></tr>
    <tr><td><code>{'{{date}}'}</code> · <code>{'{{date:FORMATO}}'}</code></td><td class="wrap">hoy, en <code>YYYY-MM-DD</code> o en el formato indicado</td></tr>
    <tr><td><code>{'{{time}}'}</code> · <code>{'{{time:FORMATO}}'}</code></td><td class="wrap">la hora, por defecto <code>HH:mm</code></td></tr>
    <tr><td><code>{'{{book}}'}</code> · <code>{'{{folder}}'}</code></td><td class="wrap">el nombre del libro · la carpeta de la nota nueva</td></tr>
    <tr><td><code>{'{{source}}'}</code> · <code>{'{{task}}'}</code></td><td class="wrap">enlace de vuelta a la tarea de origen · su texto (al promover)</td></tr>
    <tr><td><code>{'{{key}}'}</code> · <code>{'{{project}}'}</code></td><td class="wrap">la clave <code>KEY-n</code> de la issue · el título del proyecto</td></tr>
    <tr><td><code>{'{{cursor}}'}</code></td><td class="wrap">dónde queda el cursor después</td></tr>
  </tbody>
</table></div>
<p>Formatos: <code>YYYY YY MMMM MMM MM M DD D dddd ddd HH H mm ss [literal]</code>, con nombres de mes y de día en portugués (<code>janeiro</code>, <code>segunda-feira</code>). Los placeholders desconocidos se quedan como están.</p>
<pre>---
tags: [reunión]
---
# Reunión del {'{{date:dddd, D [de] MMMM}}'}

## Agenda
- {'{{cursor}}'}</pre>

<h2>Reglas por carpeta</h2>
<p>En Book settings → Folders (ajustes del libro → carpetas), cada carpeta puede tener una plantilla, un nombre de archivo y un tipo. Vale la regla de la carpeta más específica; la carpeta de plantillas queda fuera.</p>
<pre>"rules": [
  &#123;"folder": "Proyectos", "template": "Modelos/Proyecto.md", "name": "{'{{date:YYYY-MM-DD}} {{title}}'}"&#125;,
  &#123;"folder": "Tableros", "kind": "board"&#125;,
  &#123;"folder": "Mapas", "kind": "canvas", "template": "Modelos/Mapa.canvas"&#125;,
  &#123;"folder": "Inbox", "promote_target": true, "template": "Modelos/Tarea.md"&#125;
]</pre>
<p>Hasta 50 reglas y un único <code>promote_target</code>, la carpeta por defecto a la que van las tareas promovidas.</p>

<h2>Tarea → nota</h2>
<p><code>task.promote</code> crea una nota a partir de una tarea: las fechas y etiquetas van al frontmatter, las líneas anidadas se convierten en el cuerpo, y la tarea pasa a ser <code>- [ ] [nota](nota.md) … ^id</code>, conservando todos los tokens para que siga en la agenda.</p>
