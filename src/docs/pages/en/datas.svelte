<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Dates, agenda and calendar</h1>
<p class="lede">Dates live in the text: tokens in tasks, cards and canvas nodes, or keys in the frontmatter. A single date reader feeds tasks, boards, the agenda, the calendar, reminders and the ICS feed. Times are “floating” (no time zone); the server uses the book's time zone, <code>America/Sao_Paulo</code> by default.</p>

<h2>Tokens lumi reads</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Field</th><th>Emoji (Obsidian Tasks)</th><th>Alternatives</th></tr></thead>
  <tbody>
    <tr><td>due</td><td><code>📅 2026-12-10</code></td><td class="wrap"><code>[due:: 2026-12-10]</code>, in Kanban <code>@&#123;2026-12-10&#125;</code></td></tr>
    <tr><td>scheduled</td><td><code>⏳ 2026-12-08</code></td><td class="wrap"><code>[scheduled:: …]</code></td></tr>
    <tr><td>start</td><td><code>🛫 2026-12-01</code></td><td class="wrap"><code>[start:: …]</code></td></tr>
    <tr><td>created</td><td><code>➕ 2026-11-20</code></td><td class="wrap"><code>[created:: …]</code></td></tr>
    <tr><td>done</td><td><code>✅ 2026-11-30</code></td><td class="wrap"><code>[done:: …]</code></td></tr>
    <tr><td>cancelled</td><td><code>❌ 2026-11-29</code></td><td class="wrap"><code>[cancelled:: …]</code></td></tr>
    <tr><td>repeat</td><td><code>🔁 every week</code></td><td class="wrap">—</td></tr>
    <tr><td>time</td><td>—</td><td class="wrap">in Kanban <code>@@&#123;14:00&#125;</code>; <code>[due:: 2026-12-10 14:00]</code></td></tr>
    <tr><td>reminder</td><td>—</td><td class="wrap"><code>(@2026-12-10 09:00)</code>, <code>[remind:: …]</code>; with no time, it fires at 09:00</td></tr>
  </tbody>
</table></div>
<p>The date must be a real day written as <code>YYYY-MM-DD</code>. Tokens inside <code>`code`</code> are ignored. A token already written keeps the form it was written in; what lumi writes follows one canonical form per context.</p>

<h2>Repetition</h2>
<pre>🔁 every day | week | month | year
🔁 every 2 weeks
🔁 every weekday
🔁 every monday, friday
🔁 every week when done</pre>
<p>Completing a repeating item inserts the next occurrence above it in the same step (one undo reverts both) and stamps <code>✅ today</code> on the completed one. Short months clamp the day (Jan 31 → Feb 28 or 29).</p>

<h2>Daily notes</h2>
<p><kbd>Space</kbd> <kbd>d</kbd> <kbd>h</kbd> (or <kbd>Space</kbd> <kbd>n</kbd> <kbd>d</kbd>, or <code>:hoje</code>) opens today's note, creating it from the template if it is missing. Defaults: folder <code>Diário</code>, format <code>YYYY-MM-DD</code>, no template; a <code>/</code> in the format creates subfolders.</p>

<h2>Agenda and calendar</h2>
<p><kbd>Space</kbd> <kbd>d</kbd> <kbd>a</kbd> opens the <strong>Agenda</strong> (overdue, today, in progress, tomorrow, next 7 days, later, no date) and <kbd>Space</kbd> <kbd>d</kbd> <kbd>c</kbd> the <strong>Calendar</strong>, always in the current pane. <code>:vagenda</code> and <code>:vcalendario</code> open them beside.</p>
<KeyTable caption="Calendar" rows={[
  ['h / l', 'previous / next day'],
  ['j / k', 'week (month view) or hour (week and day views)'],
  ['H / L', 'page'],
  ['t', 'today'],
  ['m / w / d', 'month / week / day'],
  ['Enter / o', 'open / open beside'],
  ['a', 'add'],
  ['x', 'complete'],
  ['> / <', 'reschedule ±1 day'],
  ['+ / -', '±15 min', 'here - does not open the explorer'],
  ['b', 'all books'],
  ['u / .', 'undo / repeat'],
]} />

<h2>Subscribe via ICS</h2>
<p>An <code>lpc_</code> token gives a read-only calendar feed for any app that accepts ICS (with the <code>webcal://</code> form).</p>
<pre>lumi calendar token create --book Team --name phone
<span class="c"># → https://your-server.example/api/calendars/lpc_….ics  (shown once)</span>
lumi calendar token list
lumi calendar token revoke &lt;id&gt;     <span class="c"># takes effect immediately</span></pre>
<ul>
  <li>Titles only: no body, tags or paths. Done items show with <code>✓</code>.</li>
  <li>Repeats become <code>RRULE</code> and reminders become <code>VALARM</code>; timed events last 1 h.</li>
  <li>Window: from 90 days back to 365 days ahead. Up to 20 tokens per person, 50 books per token.</li>
  <li>It does not import <code>.ics</code> and does not sync both ways.</li>
</ul>

<h2>From the terminal</h2>
<pre>lumi agenda [--days N] [--watch]
lumi remind list
lumi daily
lumi date set team/agenda due tomorrow     <span class="c"># today, yesterday, ±Nd, DD/MM[/YYYY], none</span></pre>
