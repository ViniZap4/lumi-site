<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import OpsFlow from '../../../diagrams/OpsFlow.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Operações (lumi-ops/1)</h1>
<p class="lede">Tudo que muda uma nota de forma estruturada (mover um cartão, marcar uma tarefa, criar uma sprint, ligar dois nós) é uma <strong>operação</strong> de um registro único. Cada uma tem um planejador puro que devolve edições mínimas e o inverso exato.</p>

<Figure caption="Do pedido ao desfazer: o mesmo planejador serve o cliente ao vivo e o executor do servidor.">
  <OpsFlow />
</Figure>

<h2>O registro</h2>
<ul>
  <li><code>ops/registry.json</code> no <code>lumi-spec</code>, versão 1.6.0: <strong>64 operações</strong>, 52 de escrita e 12 de leitura.</li>
  <li>Cada uma declara permissões, se é destrutiva, se é idempotente, o escopo (nota, várias, livro) e os argumentos em JSON Schema.</li>
  <li>Daí são gerados as ferramentas MCP, os verbos da CLI, os comandos da paleta e os tipos de TypeScript e Swift.</li>
  <li>Famílias: leitura, datas, notas, links, tarefas, cartões, colunas, quadros, projetos e sprints, canvas, contorno (mapa mental) e modelos.</li>
</ul>

<h2>Planejadores</h2>
<pre>plan(text, args, ctx) → &#123; edits, inverse, result &#125;</pre>
<ul>
  <li>Puros e determinísticos: a data e a semente de ids vêm do <code>ctx</code>. Implementados em Go, TypeScript e Swift, presos aos mesmos vetores.</li>
  <li>Edições em UTF-16, ordenadas, disjuntas e mínimas, sem nunca partir um par substituto.</li>
  <li>Endereços por conteúdo: um cartão é <code>&#123;lane, h, i&#125;</code> (hash FNV-1a das linhas) ou um <code>^id</code>. Se o alvo mudou, a resposta é <code>409 stale_address</code> com o endereço novo; nada é adivinhado.</li>
  <li>Orçamento: ≤ 1 ms num quadro de 500 cartões, ≤ 3 ms num canvas de 1.000 nós.</li>
</ul>

<h2>O executor</h2>
<p><code>POST /api/vaults/:vault/ops</code> recebe até 100 operações:</p>
<ol>
  <li>Valida cada uma contra o esquema; um erro e nada é aplicado.</li>
  <li>Confere as permissões: papel ∩ escopo do token ∩ teto de IA. Espelho: <code>403 mirror_read_only</code>. Epoch errado: <code>409 lineage_changed</code>.</li>
  <li>Agrupa por nota, trava a sala e aplica todas as edições de uma nota numa transação do yrs.</li>
  <li>Persiste, repassa aos clientes ao vivo e espelha no disco como qualquer edição.</li>
  <li>Responde com o <code>changeset_id</code>; entre notas diferentes pode haver sucesso parcial (<code>207</code>).</li>
</ol>

<h2>Changesets e desfazer</h2>
<ul>
  <li>Toda escrita sem sessão ao vivo vira um changeset com o inverso guardado por 30 dias.</li>
  <li><code>POST /api/changesets/:id/revert</code> aplica o inverso depois de conferir que o texto não divergiu. A reversão também é um changeset (origem <code>…:revert</code>).</li>
  <li>A origem vem da credencial, nunca do corpo: <code>op:web</code>, <code>op:tui</code>, <code>op:apple</code>, <code>op:cli</code>, ou <code>ai:mcp</code>, <code>ai:mac</code>…</li>
  <li>Idempotência: a mesma <code>idempotency_key</code> com o mesmo corpo repete a resposta guardada (24 h), com os mesmos ids gerados.</li>
  <li>No cliente ao vivo, a operação roda numa transação com origem <code>lumi:op</code>: uma operação, um passo de desfazer.</li>
</ul>
