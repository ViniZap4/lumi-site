<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import SyncFlow from '../../../diagrams/SyncFlow.svelte';
  import OfflineFlow from '../../../diagrams/OfflineFlow.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Colaboración y offline</h1>
<p class="lede">La web y la Mac editan en vivo con Yjs, un CRDT: las ediciones de todos se fusionan sin conflicto. La terminal envía al guardar, por REST, con un diff de tres vías. En todos, el disco sigue siendo markdown.</p>

<h2>Qué es en vivo</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Qué</th><th>Web y Mac</th><th>Terminal</th></tr></thead>
  <tbody>
    <tr><td>Texto de una nota</td><td class="wrap">en vivo, tecla a tecla, con el cursor y el nombre de cada persona</td><td class="wrap">el archivo se actualiza cuando el servidor avisa; tu texto se envía al guardar</td></tr>
    <tr><td>Tablero Kanban (nota)</td><td class="wrap">en vivo. En la web ves en qué tarjeta está cada persona y la tarjeta que arrastra; la Mac todavía no lo muestra ni lo comunica a los demás</td><td class="wrap">igual que el texto</td></tr>
    <tr><td>Canvas</td><td class="wrap">en vivo; un movimiento se guarda cuando sueltas el nodo. En la web, los demás ven tu cursor, tu selección y el nodo mientras lo arrastras; en la Mac, todavía no</td><td class="wrap">solo lectura en pantalla; el archivo se actualiza</td></tr>
    <tr><td>Vistas de proyecto</td><td class="wrap">se releen entre 1 y 2 segundos después de un cambio. En la web ves en qué issue está cada persona y qué arrastra</td><td class="wrap">siguen los archivos</td></tr>
  </tbody>
</table></div>

<h2>Entrar a una nota</h2>
<Figure caption="Las cinco reglas: nunca sembrar; entrar vacío y editar solo después del SyncStep2; solo operaciones por rangos; una réplica por nota; los editores opacos fusionan en tres vías.">
  <SyncFlow />
</Figure>
<ul>
  <li>El ticket del WebSocket es de un solo uso, vale 30 s y va en la URL como <code>?ticket=</code>. Un ticket de lectura (<code>mode: "read"</code>) sirve para lectores y espejos: el socket nunca envía cambios.</li>
  <li>Cada tecla se convierte en la edición mínima (borrar/insertar en un rango) dentro de una transacción. Deshacer solo deshace tus propias ediciones.</li>
  <li>El servidor refleja el texto en el archivo <code>.md</code> 500 ms después de la última edición.</li>
</ul>

<h2>Presencia</h2>
<ul>
  <li>Los cursores de otras personas conservan su modo (bloque en NORMAL, línea en INSERT) y se deslizan hasta su nuevo lugar en 220 ms como máximo. El nombre aparece junto al cursor cuando se mueve y desaparece después de 1,5 s; un cursor quieto por 12 s se atenúa.</li>
  <li>Una edición remota se ilumina una vez (700 ms), solo si está en la parte visible de la nota.</li>
  <li>Hasta tres personas aparecen como iniciales en la línea inferior; más que eso se convierte en un contador.</li>
  <li>En la web, el canvas, el kanban y los proyectos también muestran quién está ahí. Nada de una carpeta restringida aparece para quien no puede verla.</li>
  <li>Un agente de IA es solo una presencia más: nombre, color y cursor propios.</li>
</ul>

<h2>Sin conexión</h2>
<Figure caption="La réplica guarda la nota; el crdt_epoch decide si se puede fusionar.">
  <OfflineFlow />
</Figure>
<ul>
  <li>Después del primer SyncStep2, cada nota tiene una réplica: IndexedDB <code>lumi-offline</code> en la web, <code>Application Support/lumi/replicas/</code> en la Mac.</li>
  <li>Abrir en frío, sin red, funciona y se puede editar. “Pending” (“Pendente” en portugués) marca las ediciones que el servidor todavía no confirmó.</li>
  <li>Recibir el SyncStep2 no prueba que el servidor guardó todo: la réplica solo se borra después de una confirmación (la Mac envía una sonda; la web consulta <code>/state-vector</code>).</li>
  <li>Si un texto escrito se pierde en el camino al servidor, la web suele notarlo en unos 5 segundos y se reconecta. Un borrado perdido solo se reenvía en la próxima conexión.</li>
  <li><strong>LGPD</strong> (la ley brasileña de protección de datos): cerrar sesión, que la sesión se cierre o perder el acceso al libro borra las réplicas, después de ofrecer exportarlas.</li>
</ul>

<h2>Terminal: tres vías</h2>
<ol>
  <li><code>GET …/snapshot</code> trae el texto, el estado y el <code>crdt_epoch</code>; lumi guarda esa base.</li>
  <li>Editas, en el editor de lumi o en tu <code>$EDITOR</code>, todo el tiempo que quieras, incluso sin conexión.</li>
  <li><code>POST …/diff</code> envía el texto editado con el <code>base_state</code>. El servidor aplica tu diff sobre la base y lo fusiona con lo que cambió en vivo mientras tanto.</li>
  <li>Vuelve el texto fusionado, que se graba en el <code>.md</code>. El epoch se verifica antes de cada envío.</li>
</ol>

<h3>Cuando el servidor vuelve de un respaldo</h3>
<p>Si el texto de tu equipo es más nuevo que el del servidor restaurado, la terminal guarda el tuyo en una copia. Las notas que el servidor no tiene siguen en la carpeta: <code>lumi vault sync</code> lista las que reconoce y no las envía. Un canvas nuevo de la carpeta va con <code>--new-canvas "carpeta/x.canvas"</code>.</p>
