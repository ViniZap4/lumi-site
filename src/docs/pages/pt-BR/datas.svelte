<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Datas, agenda e calendário</h1>
<p class="lede">Datas moram no texto: tokens em tarefas, cartões e nós de canvas, ou chaves no frontmatter. Um único leitor de datas alimenta tarefas, quadros, agenda, calendário, lembretes e o feed ICS. Os horários são “flutuantes” (sem fuso); o servidor usa o fuso do livro, por padrão <code>America/Sao_Paulo</code>.</p>

<h2>Tokens que o lumi lê</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Campo</th><th>Emoji (Obsidian Tasks)</th><th>Alternativas</th></tr></thead>
  <tbody>
    <tr><td>prazo</td><td><code>📅 2026-12-10</code></td><td class="wrap"><code>[due:: 2026-12-10]</code>, no Kanban <code>@&#123;2026-12-10&#125;</code></td></tr>
    <tr><td>agendado</td><td><code>⏳ 2026-12-08</code></td><td class="wrap"><code>[scheduled:: …]</code></td></tr>
    <tr><td>início</td><td><code>🛫 2026-12-01</code></td><td class="wrap"><code>[start:: …]</code></td></tr>
    <tr><td>criado</td><td><code>➕ 2026-11-20</code></td><td class="wrap"><code>[created:: …]</code></td></tr>
    <tr><td>feito</td><td><code>✅ 2026-11-30</code></td><td class="wrap"><code>[done:: …]</code></td></tr>
    <tr><td>cancelado</td><td><code>❌ 2026-11-29</code></td><td class="wrap"><code>[cancelled:: …]</code></td></tr>
    <tr><td>repetir</td><td><code>🔁 every week</code></td><td class="wrap">—</td></tr>
    <tr><td>hora</td><td>—</td><td class="wrap">no Kanban <code>@@&#123;14:00&#125;</code>; <code>[due:: 2026-12-10 14:00]</code></td></tr>
    <tr><td>lembrete</td><td>—</td><td class="wrap"><code>(@2026-12-10 09:00)</code>, <code>[remind:: …]</code>; sem hora, dispara às 09:00</td></tr>
  </tbody>
</table></div>
<p>A data tem de ser um dia real escrito como <code>AAAA-MM-DD</code>. Tokens dentro de <code>`código`</code> são ignorados. Um token já escrito mantém a forma em que foi escrito; o que o lumi escreve segue uma forma canônica por contexto.</p>

<h2>Repetição</h2>
<pre>🔁 every day | week | month | year
🔁 every 2 weeks
🔁 every weekday
🔁 every monday, friday
🔁 every week when done</pre>
<p>Concluir um item que se repete insere a próxima ocorrência acima dele no mesmo passo (um desfazer volta os dois) e carimba <code>✅ hoje</code> no concluído. Meses curtos ajustam o dia (31/1 → 28 ou 29/2).</p>

<h2>Notas diárias</h2>
<p><kbd>Space</kbd> <kbd>d</kbd> <kbd>h</kbd> (ou <kbd>Space</kbd> <kbd>n</kbd> <kbd>d</kbd>, ou <code>:hoje</code>) abre a nota de hoje, criando a partir do modelo se faltar. Padrões: pasta <code>Diário</code>, formato <code>YYYY-MM-DD</code>, sem modelo; um <code>/</code> no formato cria subpastas.</p>

<h2>Agenda e calendário</h2>
<p><kbd>Space</kbd> <kbd>d</kbd> <kbd>a</kbd> abre a <strong>Agenda</strong> (atrasadas, hoje, em andamento, amanhã, próximos 7 dias, mais tarde, sem data) e <kbd>Space</kbd> <kbd>d</kbd> <kbd>c</kbd> o <strong>Calendário</strong>, sempre no painel atual. <code>:vagenda</code> e <code>:vcalendario</code> abrem ao lado.</p>
<KeyTable caption="Calendário" rows={[
  ['h / l', 'dia anterior / seguinte'],
  ['j / k', 'semana (mês) ou hora (semana e dia)'],
  ['H / L', 'página'],
  ['t', 'hoje'],
  ['m / w / d', 'mês / semana / dia'],
  ['Enter / o', 'abrir / abrir ao lado'],
  ['a', 'adicionar'],
  ['x', 'concluir'],
  ['> / <', 'remarcar ±1 dia'],
  ['+ / -', '±15 min', 'aqui - não abre o explorador'],
  ['b', 'todos os livros'],
  ['u / .', 'desfazer / repetir'],
]} />

<h2>Assinar por ICS</h2>
<p>Um token <code>lpc_</code> dá um feed de calendário só de leitura para qualquer app que aceite ICS (com a forma <code>webcal://</code>).</p>
<pre>lumi calendar token create --book Equipe --name celular
<span class="c"># → https://seu-servidor.example/api/calendars/lpc_….ics  (mostrado uma vez)</span>
lumi calendar token list
lumi calendar token revoke &lt;id&gt;     <span class="c"># vale na hora</span></pre>
<ul>
  <li>Só títulos: nada de corpo, tags ou caminhos. Itens feitos aparecem com <code>✓</code>.</li>
  <li>Repetições viram <code>RRULE</code> e lembretes viram <code>VALARM</code>; eventos com hora duram 1 h.</li>
  <li>Janela: de 90 dias atrás a 365 dias à frente. Até 20 tokens por pessoa, 50 livros por token.</li>
  <li>Não importa <code>.ics</code> nem sincroniza nos dois sentidos.</li>
</ul>

<h2>Pelo terminal</h2>
<pre>lumi agenda [--days N] [--watch]
lumi remind list
lumi daily
lumi date set equipe/pauta prazo amanhã     <span class="c"># hoje, ontem, ±Nd, DD/MM[/AAAA], nenhum</span></pre>
