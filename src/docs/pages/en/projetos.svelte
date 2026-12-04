<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Projects and tasks</h1>
<p class="lede">A project is a folder of ordinary notes. lumi reads the frontmatter and the boards and computes the rest (progress, velocity, health) without ever writing numbers to disk.</p>

<h2>On disk</h2>
<pre>Launch/
  project.md                   <span class="c">lumi: project · key · status · owner · cadence · workflow</span>
  backlog.md                   <span class="c">board: Ideias | Pronto | Refinar</span>
  sprints/2026-S49.md          <span class="c">board · lumi: sprint · start · end · goal · capacity</span>
  milestones/v1.md             <span class="c">lumi: milestone · due · status</span>
  epicos/Offline editor.md     <span class="c">lumi: epic · milestone · start · target · color</span>
  notas/LAN-12 Announcement.md <span class="c">lumi: issue · status · assignee · est · due · priority</span></pre>
<ul>
  <li>Sprints are named <code>YYYY-S&lt;ISO week&gt;</code> and last the <code>cadence</code> (default <code>2w</code>). Lanes come from <code>workflow</code>, or <code>A fazer | Fazendo | Revisão | Feito</code> (folder names like <code>epicos/</code> and <code>notas/</code> and the default lanes are part of the format and stay in Portuguese).</li>
  <li>On a project board, each card is an issue; moving the card changes the issue's status.</li>
  <li>Velocity: the average delivered over the last 3 closed sprints. Health: on track, at risk or behind.</li>
</ul>

<h2>The project view</h2>
<p>Opening <code>project.md</code> shows six tabs right in the pane, no modal: <strong>Project · Backlog · Sprint · Roadmap · Issues · Reports</strong>. <kbd>1</kbd>…<kbd>6</kbd> pick the tab; <kbd>]</kbd> <kbd>v</kbd> and <kbd>[</kbd> <kbd>v</kbd> move from one to the next.</p>
<KeyTable rows={[
  ['Space P p', 'Project'],
  ['Space P b · P l', 'Backlog · plan the sprint'],
  ['Space P s', 'Sprint'],
  ['Space P r', 'Roadmap'],
  ['Space P i', 'Issues'],
  ['Space P g', 'Reports'],
  ['Space P o …', 'the same tab in a vertical split'],
  ['Space n p / s / m / e / i', 'new project / sprint / milestone / epic / issue'],
]} />
<p>Commands: <code>:projeto</code>, <code>:backlog</code>, <code>:sprint</code>, <code>:roadmap</code>, <code>:issues</code>, <code>:relatorios</code>. In the Backlog, <kbd>V</kbd> selects and <kbd>p</kbd>/<kbd>P</kbd> plan into the active/next sprint. The terminal doesn't have the project view yet; it has <code>lumi project status</code>, <code>lumi roadmap</code> and <code>lumi issue list</code>.</p>

<h2>Task status</h2>
<p>Besides <code>[ ]</code> and <code>[x]</code>, each book has a status registry (Book settings → Tasks). Clicking the marker advances through the cycle; <kbd>g</kbd> <kbd>S</kbd>, a right-click or a long press open the picker.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Marker</th><th>Name</th><th>Type</th></tr></thead>
  <tbody>
    <tr><td><code>[ ]</code></td><td>To do</td><td>open</td></tr>
    <tr><td><code>[x]</code></td><td>Done</td><td>done</td></tr>
    <tr><td><code>[/]</code></td><td>In progress</td><td>open</td></tr>
    <tr><td><code>[-]</code></td><td>Cancelled</td><td>counts as done, struck through</td></tr>
    <tr><td><code>[&gt;]</code> · <code>[&lt;]</code></td><td>Deferred · Scheduled</td><td>open</td></tr>
    <tr><td><code>[!]</code> · <code>[?]</code></td><td>Important · Question</td><td>open</td></tr>
    <tr><td><code>[*] ["] [i] [b] [I] [p] [c] [l]</code></td><td class="wrap">Star, Quote, Info, Bookmark, Idea, Pros, Cons, Location</td><td class="wrap">not a task: becomes a marker with no checkbox</td></tr>
  </tbody>
</table></div>
<p><strong>Compound markers</strong> (a lumi extension): a modifier after the status, <code>!</code> important, <code>?</code> question, <code>*</code> star. E.g. <code>- [x!]</code>, <code>- [/?]</code>. <kbd>x</kbd> toggles between open and done and keeps the modifier. Obsidian shows these as text.</p>
