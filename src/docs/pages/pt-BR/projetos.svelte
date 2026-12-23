<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Projetos e tarefas</h1>
<p class="lede">Projetos, issues, ciclos e releases são notas comuns com frontmatter. O lumi lê essas notas e calcula o resto (progresso, velocidade, atraso) sem gravar números no disco.</p>

<h2>No disco</h2>
<pre>Projetos/Lançamento.md                 <span class="c">lumi: project</span>
Issues/2026/12/LAN-12 Anúncio.md       <span class="c">lumi: issue · key · type · status · projects · parent · cycle · release · due</span>
Ciclos/Ciclo 50.md                     <span class="c">lumi: cycle</span>
Releases/v1.md                         <span class="c">lumi: release</span></pre>
<ul>
  <li>Quem manda é a chave <code>lumi:</code>, não a pasta. O explorador esconde Issues, Ciclos e Releases por padrão.</li>
  <li>Uma issue pode estar em vários projetos. Projetos, pai, ciclo e release são caminhos relativos ao livro, nunca wikilinks.</li>
  <li>Tipos: <code>epic</code>, <code>feature</code>, <code>task</code>, <code>bug</code>, <code>chore</code>. Status: Backlog, A fazer, Fazendo, Revisão, Feito, Cancelado. O livro pode mudar as duas listas.</li>
  <li>A chave (<code>LAN-12</code>) nunca muda nem volta a ser usada. Mudar o título não renomeia o arquivo.</li>
</ul>

<h3>Livros no modelo antigo</h3>
<p>Livros criados antes usam o modelo 1: uma pasta por projeto, com <code>project.md</code>, <code>backlog.md</code>, sprints e marcos. Eles continuam funcionando. Para passar ao modelo novo, veja antes o que muda:</p>
<pre>lumi project migrate equipe --dry-run     <span class="c"># o que muda, sem gravar</span>
lumi project migrate equipe --project P   <span class="c"># converte as issues, um projeto por vez</span>
lumi project migrate equipe --finish      <span class="c"># muda o livro para o modelo novo</span>
lumi project migrate equipe --revert      <span class="c"># só em livro local, por até 30 dias</span></pre>
<p>Num livro local, sem <code>--project</code>, o segundo comando converte todos os projetos. Num livro ligado a um servidor, passe um projeto de cada vez; para desfazer, use <code>lumi undo &lt;id&gt;</code> em cada alteração da migração (<code>lumi changes equipe</code> mostra os ids).</p>

<h2>A visão de projeto</h2>
<p>Num livro no modelo de projetos v2, abrir um projeto mostra uma barra com seis vistas, no próprio painel, sem modal. Os dígitos trocam na hora, de qualquer vista; o projeto abre no Quadro. O filtro, a issue do cursor e o painel aberto continuam iguais ao trocar de vista.</p>
<KeyTable rows={[
  ['1', 'Quadro: uma coluna por passo do fluxo'],
  ['2', 'Lista: linhas agrupadas por status, dobráveis'],
  ['3', 'Árvore: a hierarquia de pais, com progresso'],
  ['4', 'Ciclo: o Backlog ao lado do ciclo, com capacidade e burndown'],
  ['5', 'Roadmap: releases, ciclos, épicos e issues com data numa linha do tempo'],
  ['6', 'Relatórios: burndown, velocidade, fluxo e contagens'],
  ['v', 'o seletor de vistas, com a Visão geral como sétima linha'],
  ['] v / [ v', 'vista seguinte / anterior'],
  ['Esc', 'primeiro limpa a seleção, depois fecha o painel'],
]} />
<p>De qualquer lugar do livro, <kbd>Space</kbd> <kbd>P</kbd> + uma letra abre o projeto numa vista: <kbd>k</kbd> Quadro, <kbd>l</kbd> Lista, <kbd>t</kbd> Árvore, <kbd>c</kbd> Ciclo, <kbd>r</kbd> Roadmap, <kbd>g</kbd> Relatórios, <kbd>v</kbd> a visão geral, <kbd>p</kbd> o seletor de projetos; <kbd>Space</kbd> <kbd>P</kbd> <kbd>o</kbd> + a letra faz o mesmo numa divisão vertical. Trocar de vista atualiza a entrada atual do histórico, então <kbd>Ctrl-o</kbd> / <kbd>Ctrl-i</kbd> voltam para a vista e o cursor onde você estava. Livros ainda no modelo v1 mantêm <code>Space P p b l s r i g</code> (Projeto, Backlog, planejar, Sprint, Roadmap, Issues, Relatórios).</p>

<h3>Teclas nas vistas</h3>
<KeyTable rows={[
  ['a / A', 'nova issue / sub-issue'],
  ['/', 'filtrar'],
  ['s b · s c · s m', 'só o backlog · o ciclo atual · as minhas', 's o abertas, s n sem projeto, s a todas'],
  ['s g / s s', 'agrupar / guardar o filtro como padrão', 'agrupar só na Lista'],
  ['m · t · p', 'status · tipo · projetos da issue'],
  ['c · r', 'ciclo · release da issue'],
  ['[ c / ] c', 'ciclo anterior / seguinte', 'no Ciclo'],
  ['L / H', 'planejar no ciclo / devolver ao backlog', 'no Ciclo'],
  ['C · S · X', 'criar · iniciar · fechar o ciclo', 'no Ciclo'],
  ['h l / H L', 'mover as datas / só o fim', 'no Roadmap; + e - mudam o zoom, t vai para hoje'],
  ['h l / t', 'trocar de gráfico / ver como tabela', 'nos Relatórios'],
]} />
<p>A linha de captura entende atalhos: <code>!bug Falha ao abrir canvas @ana p1 #sync +Web &gt;LAN-3 ~5</code> define tipo, responsável, prioridade, etiqueta, projeto, pai e estimativa. Fechar um ciclo leva as issues abertas para o próximo ciclo ou para o backlog, e um só desfazer volta tudo.</p>

<h3>Vínculos</h3>
<p>Uma issue pode apontar para um commit, um pull request, um repositório ou qualquer endereço https. Eles ficam na seção Vínculos do painel e no frontmatter. No terminal: <code>lumi issue link add equipe/LAN-12 https://…</code>. O lumi nunca abre o endereço por conta própria.</p>

<h3>O painel é uma janela</h3>
<p><kbd>Tab</kbd> abre a issue do cursor num painel lateral e passa o foco para ele; <kbd>Tab</kbd> de novo volta ao corpo com o painel ainda aberto. O painel conta como a janela do lado dele: <kbd>Ctrl-w</kbd> <kbd>h</kbd>/<kbd>j</kbd>/<kbd>k</kbd>/<kbd>l</kbd> e <kbd>Ctrl-h</kbd>/<kbd>j</kbd>/<kbd>k</kbd>/<kbd>l</kbd> passam entre o corpo, o painel e o painel vizinho, e <kbd>Ctrl-w</kbd> <kbd>z</kbd> põe o painel em tela cheia. Uma tecla que o lado em foco não conhece é recusada ali, nunca repassada ao quadro atrás. <kbd>Enter</kbd> abre a issue em tela cheia no painel.</p>
<p>Web, Mac e terminal usam as mesmas teclas.</p>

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
