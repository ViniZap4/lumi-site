<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Projetos e tarefas</h1>
<p class="lede">Um projeto é uma pasta de notas comuns. O lumi lê o frontmatter e os quadros e calcula o resto (progresso, velocidade, saúde) sem nunca gravar números no disco.</p>

<h2>No disco</h2>
<pre>Lançamento/
  project.md               <span class="c">lumi: project · key · status · owner · cadence · workflow</span>
  backlog.md               <span class="c">quadro: Ideias | Pronto | Refinar</span>
  sprints/2026-S49.md      <span class="c">quadro · lumi: sprint · start · end · goal · capacity</span>
  milestones/v1.md         <span class="c">lumi: milestone · due · status</span>
  epicos/Editor offline.md <span class="c">lumi: epic · milestone · start · target · color</span>
  notas/LAN-12 Anúncio.md  <span class="c">lumi: issue · status · assignee · est · due · priority</span></pre>
<ul>
  <li>Sprints se chamam <code>AAAA-S&lt;semana ISO&gt;</code> e duram o <code>cadence</code> (padrão <code>2w</code>). As colunas vêm do <code>workflow</code>, ou <code>A fazer | Fazendo | Revisão | Feito</code>.</li>
  <li>Num quadro de projeto, cada cartão é uma issue; mover o cartão muda o status da issue.</li>
  <li>Velocidade: a média do que foi entregue nas últimas 3 sprints fechadas. Saúde: no ritmo, em risco ou atrasado.</li>
</ul>

<h2>A visão de projeto</h2>
<p>Abrir <code>project.md</code> mostra seis abas no próprio painel, sem modal: <strong>Projeto · Backlog · Sprint · Roadmap · Issues · Relatórios</strong>. <kbd>1</kbd>…<kbd>6</kbd> escolhem a aba; <kbd>]</kbd> <kbd>v</kbd> e <kbd>[</kbd> <kbd>v</kbd> passam de uma a outra.</p>
<KeyTable rows={[
  ['Space P p', 'Projeto'],
  ['Space P b · P l', 'Backlog · planejar a sprint'],
  ['Space P s', 'Sprint'],
  ['Space P r', 'Roadmap'],
  ['Space P i', 'Issues'],
  ['Space P g', 'Relatórios'],
  ['Space P o …', 'a mesma aba numa divisão vertical'],
  ['Space n p / s / m / e / i', 'novo projeto / sprint / marco / épico / issue'],
]} />
<p>Comandos: <code>:projeto</code>, <code>:backlog</code>, <code>:sprint</code>, <code>:roadmap</code>, <code>:issues</code>, <code>:relatorios</code>. No Backlog, <kbd>V</kbd> seleciona e <kbd>p</kbd>/<kbd>P</kbd> planejam na sprint ativa/seguinte. O terminal ainda não tem a visão de projeto; tem <code>lumi project status</code>, <code>lumi roadmap</code> e <code>lumi issue list</code>.</p>

<h2>Status de tarefa</h2>
<p>Além de <code>[ ]</code> e <code>[x]</code>, cada livro tem um registro de status (Configurações do livro → Tarefas). Clicar no marcador avança no ciclo; <kbd>g</kbd> <kbd>S</kbd>, clique direito ou um toque longo abrem o seletor.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Marcador</th><th>Nome</th><th>Tipo</th></tr></thead>
  <tbody>
    <tr><td><code>[ ]</code></td><td>A fazer</td><td>aberta</td></tr>
    <tr><td><code>[x]</code></td><td>Feito</td><td>feita</td></tr>
    <tr><td><code>[/]</code></td><td>Em andamento</td><td>aberta</td></tr>
    <tr><td><code>[-]</code></td><td>Cancelado</td><td>conta como feita, riscada</td></tr>
    <tr><td><code>[&gt;]</code> · <code>[&lt;]</code></td><td>Adiado · Agendado</td><td>aberta</td></tr>
    <tr><td><code>[!]</code> · <code>[?]</code></td><td>Importante · Dúvida</td><td>aberta</td></tr>
    <tr><td><code>[*] ["] [i] [b] [I] [p] [c] [l]</code></td><td class="wrap">Destaque, Citação, Info, Marcador, Ideia, Prós, Contras, Local</td><td class="wrap">não é tarefa: vira um marcador sem caixa</td></tr>
  </tbody>
</table></div>
<p><strong>Marcadores compostos</strong> (extensão do lumi): um modificador depois do status, <code>!</code> importante, <code>?</code> dúvida, <code>*</code> destaque. Ex.: <code>- [x!]</code>, <code>- [/?]</code>. <kbd>x</kbd> alterna entre aberta e feita mantendo o modificador. O Obsidian mostra esses como texto.</p>
