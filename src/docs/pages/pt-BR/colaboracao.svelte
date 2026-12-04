<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import SyncFlow from '../../../diagrams/SyncFlow.svelte';
  import OfflineFlow from '../../../diagrams/OfflineFlow.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Colaboração e offline</h1>
<p class="lede">Web e Mac editam ao vivo por Yjs, um CRDT: as edições de todo mundo se fundem sem conflito. O terminal edita no seu <code>$EDITOR</code> e envia por REST com um diff de três vias. Em todos, o disco continua sendo markdown.</p>

<h2>Entrar numa nota</h2>
<Figure caption="As cinco regras: nunca semear; entrar vazio e só editar depois do SyncStep2; só operações em intervalos; uma réplica por nota; editores opacos fundem em três vias.">
  <SyncFlow />
</Figure>
<ul>
  <li>O ticket do WebSocket é de uso único, vale 30 s e vai na URL como <code>?ticket=</code>. Um ticket de leitura (<code>mode: "read"</code>) serve Leitores e espelhos: o socket nunca envia mudanças.</li>
  <li>Cada tecla vira a edição mínima (apagar/inserir num intervalo) numa transação. O desfazer só desfaz as suas edições.</li>
  <li>O servidor espelha o texto no arquivo <code>.md</code> 500 ms depois da última edição.</li>
</ul>

<h2>Presença</h2>
<ul>
  <li>Cursores de outras pessoas mantêm o modo delas (bloco no NORMAL, linha no INSERIR) e deslizam até o lugar novo em no máximo 220 ms. O nome aparece quando o cursor se mexe e some depois de 1,5 s; um cursor parado há 12 s fica mais fraco.</li>
  <li>Uma edição remota acende uma vez (700 ms), só se estiver na parte visível da nota.</li>
  <li>Até três pessoas aparecem como iniciais na linha de baixo; mais que isso viram um contador.</li>
  <li>Um agente de IA é só mais uma presença: nome, cor e cursor próprios.</li>
</ul>

<h2>Offline</h2>
<Figure caption="A réplica guarda a nota; o crdt_epoch decide se dá para fundir.">
  <OfflineFlow />
</Figure>
<ul>
  <li>Depois do primeiro SyncStep2, cada nota tem uma réplica: IndexedDB <code>lumi-offline</code> na web, <code>Application Support/lumi/replicas/</code> no Mac.</li>
  <li>Abrir a frio, sem rede, funciona e é editável. “Pendente N” conta as edições ainda não confirmadas pelo servidor.</li>
  <li>Receber o SyncStep2 não prova que o servidor guardou tudo: a réplica só é apagada depois de uma confirmação (o Mac manda uma sonda; a web consulta <code>/state-vector</code>).</li>
  <li><strong>LGPD</strong>: sair da conta, ter a sessão encerrada ou perder o acesso ao livro apaga as réplicas, depois de oferecer exportar.</li>
</ul>

<h2>Terminal: três vias</h2>
<ol>
  <li><code>GET …/snapshot</code> traz o texto, o estado e o <code>crdt_epoch</code>; o lumi guarda essa base.</li>
  <li>Você edita no <code>$EDITOR</code>, pelo tempo que quiser, até offline.</li>
  <li><code>POST …/diff</code> manda o texto editado com o <code>base_state</code>. O servidor aplica o seu diff sobre a base e funde com o que mudou ao vivo nesse meio tempo.</li>
  <li>Volta o texto fundido, que é gravado no <code>.md</code>. O epoch é conferido antes de cada envio.</li>
</ol>
