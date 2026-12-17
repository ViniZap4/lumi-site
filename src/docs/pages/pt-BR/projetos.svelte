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
<p>Num livro no modelo de projetos v2, abrir um projeto mostra uma barra com seis vistas, no próprio painel, sem modal. Os dígitos trocam na hora, de qualquer vista; o projeto abre no Quadro. O filtro, a issue do cursor e o painel aberto continuam iguais ao trocar de vista.</p>
<KeyTable rows={[
  ['1', 'Quadro: uma coluna por passo do fluxo'],
  ['2', 'Lista: linhas agrupadas por status, dobráveis'],
  ['3', 'Árvore: a hierarquia de pais, com progresso'],
  ['4', 'Ciclo', 'por enquanto mostra “em breve”'],
  ['5', 'Roadmap: releases, ciclos, épicos e issues com data numa linha do tempo'],
  ['6', 'Relatórios', 'por enquanto mostra “em breve”'],
  ['v', 'o seletor de vistas, com a Visão geral como sétima linha'],
  ['] v / [ v', 'vista seguinte / anterior'],
  ['Esc', 'primeiro limpa a seleção, depois fecha o painel'],
]} />
<p>De qualquer lugar do livro, <kbd>Space</kbd> <kbd>P</kbd> + uma letra abre o projeto numa vista: <kbd>k</kbd> Quadro, <kbd>l</kbd> Lista, <kbd>t</kbd> Árvore, <kbd>c</kbd> Ciclo, <kbd>r</kbd> Roadmap, <kbd>g</kbd> Relatórios, <kbd>v</kbd> a visão geral, <kbd>p</kbd> o seletor de projetos; <kbd>Space</kbd> <kbd>P</kbd> <kbd>o</kbd> + a letra faz o mesmo numa divisão vertical. Trocar de vista atualiza a entrada atual do histórico, então <kbd>Ctrl-o</kbd> / <kbd>Ctrl-i</kbd> voltam para a vista e o cursor onde você estava. Livros ainda no modelo v1 mantêm <code>Space P p b l s r i g</code> (Projeto, Backlog, planejar, Sprint, Roadmap, Issues, Relatórios).</p>

<h3>O painel é uma janela</h3>
<p><kbd>Tab</kbd> abre a issue do cursor num painel lateral e passa o foco para ele; <kbd>Tab</kbd> de novo volta ao corpo com o painel ainda aberto. O painel conta como a janela do lado dele: <kbd>Ctrl-w</kbd> <kbd>h</kbd>/<kbd>j</kbd>/<kbd>k</kbd>/<kbd>l</kbd> e <kbd>Ctrl-h</kbd>/<kbd>j</kbd>/<kbd>k</kbd>/<kbd>l</kbd> passam entre o corpo, o painel e o painel vizinho, e <kbd>Ctrl-w</kbd> <kbd>z</kbd> põe o painel em tela cheia. Uma tecla que o lado em foco não conhece é recusada ali, nunca repassada ao quadro atrás. <kbd>Enter</kbd> abre a issue em tela cheia no painel.</p>
<p>Web, Mac e terminal usam as mesmas teclas. A régua de ciclos e as vistas Ciclo e Relatórios chegam numa versão futura.</p>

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

<h2>Propriedades com tipo</h2>
<p>Cada propriedade do frontmatter tem um tipo, que escolhe o editor: texto, número, data e data com hora (com seletor de data), caixa de seleção, lista, tags, seleção, seleção múltipla, pessoa (membros do livro), nota (busca difusa de notas) e status. O tipo vem dos campos próprios da issue, depois do esquema <code>properties:</code> nas configurações do livro, depois das chaves conhecidas (<code>tags</code>, <code>due</code>, <code>remind</code>…) e, por fim, do próprio valor.</p>
<ul>
  <li>As propriedades ficam fechadas numa linha discreta sob o título; <kbd>Space</kbd> <kbd>v</kbd> <kbd>p</kbd> abre e fecha a grade.</li>
  <li>Na grade: <kbd>j</kbd>/<kbd>k</kbd> andam, <kbd>Enter</kbd> ou <kbd>e</kbd> editam, <kbd>a</kbd> adiciona uma propriedade, <kbd>d</kbd> <kbd>d</kbd> remove (<kbd>u</kbd> desfaz).</li>
  <li>A caixa de data entende palavras: <code>hoje</code>, <code>amanhã</code>, <code>+3d</code>, <code>sex</code>, <code>24/12</code>, e <code>amanhã 14:30</code> para data com hora.</li>
  <li>Links para notas são gravados como caminhos relativos ao livro, nunca como <code>[[ ]]</code>, então o Obsidian continua lendo o arquivo.</li>
</ul>

<h2>Quadro vivo</h2>
<p>O Quadro lê o fluxo dos status de issue do livro: as colunas são passos, da esquerda para a direita, e um passo pode empilhar até quatro etapas (Revisão sobre Reprovado). Um registro sem passos é o quadro linear de sempre.</p>
<ul>
  <li><strong>Nunca prender um cartão:</strong> as setas orientam. Um movimento fora do fluxo passa, com um aviso.</li>
  <li><strong>O caminho:</strong> cada issue guarda no frontmatter um histórico curto e limitado das etapas, gravado junto com o status. Um movimento desfeito em até 30 s não deixa rastro.</li>
  <li><strong>Progresso e atraso</strong> são calculados das tarefas da nota, nunca gravados. Uma issue pode seguir as tarefas, só para a frente: a primeira tarefa iniciada leva a Fazendo, todas concluídas a Feito, no mesmo passo de desfazer.</li>
  <li><strong>Comentários</strong> são callouts na própria nota (<code>&gt; [!comment] @ana · 2026-12-08 09:10</code>), escritos só pelas operações <code>comment.*</code> com o autor tirado da sessão; um comentário resolvido fica dobrado. O papel Commenter comenta sem editar.</li>
</ul>
