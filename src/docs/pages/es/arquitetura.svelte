<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import Architecture from '../../../diagrams/Architecture.svelte';
  import SyncFlow from '../../../diagrams/SyncFlow.svelte';
  import OfflineFlow from '../../../diagrams/OfflineFlow.svelte';
  import BooksModel from '../../../diagrams/BooksModel.svelte';
  import KeymapMap from '../../../diagrams/KeymapMap.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Arquitectura</h1>
<p class="lede">El disco (markdown + YAML) es la fuente de verdad. El servidor proyecta cada nota en un CRDT para la colaboración en vivo y refleja el texto de vuelta en el archivo. Los clientes guardan réplicas para trabajar sin conexión.</p>

<Figure caption="Visión general: tres clientes, un servidor, Postgres y el disco.">
  <Architecture />
</Figure>

<h2>Servidor</h2>
<ul>
  <li>Go con Fiber, Postgres y yrs (el CRDT de Yjs en Rust) vía cgo. Una sala por nota; el texto de la nota es un <code>Y.Text</code> llamado <code>content</code>. El frontmatter queda fuera del CRDT.</li>
  <li>Cada update aplicado va al log; el log se compacta en el snapshot cada 200 líneas o 1 MiB.</li>
  <li><code>fswatch</code> detecta ediciones hechas directamente en el disco y las fusiona en el CRDT por diff.</li>
  <li>Roles por libro (Admin, Editor, Lector, Comentarista, y roles propios) verificados en cada handler.</li>
  <li>Sesiones guardadas con hash; contraseñas con bcrypt costo 12; sesión de 30 días.</li>
</ul>

<h2>Entrar a una nota</h2>
<Figure caption="Primero vacío, después el SyncStep2, después las ediciones.">
  <SyncFlow />
</Figure>

<h2>Offline y linaje</h2>
<p>Cada nota tiene un <code>crdt_epoch</code>: 32 hex opacos, comparados solo por igualdad. Cambia únicamente cuando la nota empieza otra historia (crear, borrar y recrear, iniciar desde el archivo, copiar el libro) y nunca con ediciones, diffs, renombres o compactación. Los clientes nunca fusionan una réplica con otro epoch.</p>
<Figure caption="La decisión al volver la red.">
  <OfflineFlow />
</Figure>
<div class="tablewrap"><table>
  <thead><tr><th>Código</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><code>4401</code></td><td class="wrap">sesión inválida; con <code>ticket_stale</code>, el epoch cambió entre el ticket y la conexión</td></tr>
    <tr><td><code>4403</code></td><td class="wrap">sin permiso; <code>read_only</code> es final</td></tr>
    <tr><td><code>4404</code></td><td class="wrap">nota borrada</td></tr>
    <tr><td><code>4409</code></td><td class="wrap">lo cierra el propio cliente: la réplica es de otro linaje</td></tr>
    <tr><td><code>1012</code></td><td class="wrap"><code>mirror_rebuild</code>: el espejo reconstruyó la nota, vuelve a entrar vacío</td></tr>
  </tbody>
</table></div>

<h2>Libros y servidores</h2>
<Figure caption="Cuentas, libros, espejos y publicación.">
  <BooksModel />
</Figure>

<h2>Un mapa de teclas</h2>
<Figure caption="Las teclas también son un contrato compartido.">
  <KeymapMap />
</Figure>

<h2>Contratos compartidos</h2>
<p>El repositorio <code>lumi-spec</code> guarda los vectores de conformidad que todos los clientes ejecutan en el CI: protocolo CRDT, estado de libro, resortes de animación, teclas, LFM, fechas y las operaciones. Cuando una spec y un vector no coinciden, los dos se corrigen en el mismo PR.</p>

<h2>Presupuestos</h2>
<ul>
  <li>Tecla → pintado: p95 ≤ 8,3 ms en una nota de 20 KB (un cuadro a 120 Hz).</li>
  <li>En reposo: cero cuadros; en la web, menos del 1% de un núcleo.</li>
  <li>Servidor: aplicar un update y retransmitirlo, p50 ≤ 2 ms y p99 ≤ 10 ms.</li>
</ul>
