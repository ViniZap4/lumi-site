<h1 id="doc-title" tabindex="-1">Federación y publicación</h1>
<p class="lede">Los servidores lumi se federan. Además de la réplica en ambos sentidos, un libro puede tener un <strong>espejo</strong>: una copia de solo lectura en otro servidor, que recibe todo de la casa y nunca devuelve nada. Un espejo puede <strong>publicar</strong> el libro para lectura anónima.</p>

<h2>Federación</h2>
<ul>
  <li>Cada servidor tiene un par de claves Ed25519. Un enlace de federación une el mismo libro (mismo UUID) en dos servidores: uno es la <em>casa</em>, el otro la sigue.</li>
  <li>La casa crea una invitación de un solo uso (7 días por defecto, 30 como máximo); del otro lado, solo un operador (<code>LUMI_FEDERATION_OPERATORS</code>) la acepta.</li>
  <li>La casa aplica un techo de permisos por enlace a todo lo que manda el otro servidor. Los frames rechazados se descartan y quedan auditados.</li>
  <li>Solo la casa siembra el texto; quien sigue adopta el <code>crdt_epoch</code> de la casa.</li>
  <li><strong>Los adjuntos</strong> citados por las notas viajan con ellas, en la réplica y en el espejo, con verificación al llegar y reanudación si se corta la red. Los dos servidores necesitan esta versión. Se puede desactivar en cada vínculo. Un archivo adjuntado del lado de quien sigue todavía no vuelve a la casa.</li>
</ul>

<h3>Servidores de confianza</h3>
<ul>
  <li>Dos admins pueden declarar que sus servidores confían uno en el otro. Cada lado verifica la huella de la clave del otro fuera de lumi, por ejemplo en una llamada.</li>
  <li>Desde entonces, los grupos y las carpetas restringidas valen entre los dos. Las notas restringidas solo van a servidores que entienden y respetan las reglas de carpeta.</li>
  <li>El cambio de clave va firmado, y revocar la confianza corta el acceso. En el panel: Server → Trusted servers.</li>
</ul>

<h2>Espejos (solo lectura)</h2>
<ul>
  <li>El flujo es solo de ida, casa → espejo. Si el espejo intenta mandar contenido, la casa cierra el enlace.</li>
  <li>En el espejo, todo rol queda como máximo en leer y exportar: cualquier escritura recibe <code>403 mirror_read_only</code>. El libro muestra “Mirror of &lt;casa&gt; · read-only” (espejo de &lt;casa&gt; · solo lectura).</li>
  <li>La lectura es en vivo, con un ticket de lectura. Si una nota diverge, el espejo la reconstruye; una pasada diaria reescribe los archivos que cambiaron en el disco.</li>
  <li>Los borrados tienen un plazo para llegar al espejo (<code>LUMI_MIRROR_ERASURE_SLA</code>, por defecto 24 h).</li>
  <li>Promover un espejo a casa independiente es solo por la CLI: <code>lumi-server mirror promote &lt;libro&gt; --confirm</code>.</li>
</ul>

<h2>Publicar</h2>
<ol>
  <li>El dueño, en la casa, permite publicar al invitar al espejo y elige el alcance: solo las notas marcadas (<code>publish: true</code>, el valor por defecto; “Publish” en cada nota), una carpeta, o todo.</li>
  <li>La casa filtra todo lo que queda fuera del alcance: esas notas nunca llegan al espejo.</li>
  <li>El operador del espejo activa <code>LUMI_PUBLISH_ENABLED=true</code> y ejecuta <code>lumi-server publish enable &lt;libro&gt; --slug s</code>.</li>
  <li>El libro aparece en <code>/p/&lt;slug&gt;</code>: anónimo, sin cookies, sin referer, con un límite de 60 solicitudes por minuto por IP.</li>
</ol>
<p>Por defecto se envía <code>X-Robots-Tag: noindex, nofollow</code>. Para aparecer en buscadores, el dueño <em>y</em> el operador (<code>--robots index</code>) tienen que permitirlo.</p>

<h2>Libros sellados</h2>
<div class="callout soon"><span class="t">Diseño propuesto, todavía no implementado</span>Los libros con cifrado de extremo a extremo están diseñados en la spec (<code>docs/SPEC-ESPELHO-SELADO.md</code>, parte B), con algunas decisiones del dueño ya tomadas: clave de recuperación obligatoria, rutas y títulos también cifrados, sellar es opcional por libro. Ninguna fase se implementó todavía.</div>
