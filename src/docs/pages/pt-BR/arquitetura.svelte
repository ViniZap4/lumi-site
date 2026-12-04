<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import Architecture from '../../../diagrams/Architecture.svelte';
  import SyncFlow from '../../../diagrams/SyncFlow.svelte';
  import OfflineFlow from '../../../diagrams/OfflineFlow.svelte';
  import BooksModel from '../../../diagrams/BooksModel.svelte';
  import KeymapMap from '../../../diagrams/KeymapMap.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Arquitetura</h1>
<p class="lede">O disco (markdown + YAML) é a fonte da verdade. O servidor projeta cada nota num CRDT para a colaboração ao vivo e espelha o texto de volta no arquivo. Os clientes guardam réplicas para trabalhar offline.</p>

<Figure caption="Visão geral: três clientes, um servidor, Postgres e o disco.">
  <Architecture />
</Figure>

<h2>Servidor</h2>
<ul>
  <li>Go com Fiber, Postgres e o yrs (o CRDT do Yjs em Rust) via cgo. Uma sala por nota; o texto da nota é um <code>Y.Text</code> chamado <code>content</code>. O frontmatter fica fora do CRDT.</li>
  <li>Cada update aplicado vai para o log; o log compacta no snapshot a cada 200 linhas ou 1 MiB.</li>
  <li>O <code>fswatch</code> percebe edições feitas direto no disco e as funde no CRDT por diff.</li>
  <li>Papéis por livro (Admin, Editor, Leitor, Comentarista, e papéis próprios) checados em todo handler.</li>
  <li>Sessões guardadas com hash; senhas com bcrypt custo 12; sessão de 30 dias.</li>
</ul>

<h2>Entrar numa nota</h2>
<Figure caption="Vazio primeiro, depois o SyncStep2, depois as edições.">
  <SyncFlow />
</Figure>

<h2>Offline e linhagem</h2>
<p>Cada nota tem um <code>crdt_epoch</code>: 32 hex opacos, comparados só por igualdade. Ele muda apenas quando a nota começa outra história (criar, apagar e recriar, iniciar do arquivo, copiar o livro) e nunca em edições, diffs, renomeações ou compactação. Clientes nunca fundem uma réplica com outro epoch.</p>
<Figure caption="A decisão na volta da rede.">
  <OfflineFlow />
</Figure>
<div class="tablewrap"><table>
  <thead><tr><th>Código</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><code>4401</code></td><td class="wrap">sessão inválida; com <code>ticket_stale</code>, o epoch mudou entre o ticket e a conexão</td></tr>
    <tr><td><code>4403</code></td><td class="wrap">sem permissão; <code>read_only</code> é final</td></tr>
    <tr><td><code>4404</code></td><td class="wrap">nota apagada</td></tr>
    <tr><td><code>4409</code></td><td class="wrap">o próprio cliente fecha: a réplica é de outra linhagem</td></tr>
    <tr><td><code>1012</code></td><td class="wrap"><code>mirror_rebuild</code>: o espelho reconstruiu a nota, entre de novo vazio</td></tr>
  </tbody>
</table></div>

<h2>Livros e servidores</h2>
<Figure caption="Contas, livros, espelhos e publicação.">
  <BooksModel />
</Figure>

<h2>Um mapa de teclas</h2>
<Figure caption="As teclas também são um contrato compartilhado.">
  <KeymapMap />
</Figure>

<h2>Contratos compartilhados</h2>
<p>O repositório <code>lumi-spec</code> guarda os vetores de conformidade que todos os clientes rodam no CI: protocolo CRDT, status de livro, molas de animação, teclas, LFM, datas e as operações. Quando uma spec e um vetor discordam, os dois se corrigem no mesmo PR.</p>

<h2>Orçamentos</h2>
<ul>
  <li>Tecla → pintura: p95 ≤ 8,3 ms numa nota de 20 KB (um quadro a 120 Hz).</li>
  <li>Em repouso: zero quadros; na web, menos de 1% de um núcleo.</li>
  <li>Servidor: aplicar um update e repassar, p50 ≤ 2 ms e p99 ≤ 10 ms.</li>
</ul>
