<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Themes</h1>
<p class="lede">Web, Mac, terminal and the admin panel use the same catalogue: 73 themes, with the same names and colors. You can also bring your own in a file.</p>

<h2>The catalogue</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Family</th><th>What it has</th></tr></thead>
  <tbody>
    <tr><td>Lumi lights</td><td class="wrap">13 themes of our own: Lumi Night, Lumi Day, Oil Lamp, Firefly, Sea Breeze…</td></tr>
    <tr><td>Accessibility</td><td class="wrap">4: high contrast and colour-safe, each in a night and a day version</td></tr>
    <tr><td>Pride</td><td class="wrap">26: each flag in a night and a day version</td></tr>
    <tr><td>Classics</td><td class="wrap">30: Tokyo Night, Catppuccin, Dracula, Gruvbox, Nord, Rosé Pine, Solarized…</td></tr>
  </tbody>
</table></div>
<p>The colour-safe themes were checked against simulated color blindness, not yet by people who have it. This site uses the same catalogue: open the picker at the top of the page.</p>

<h2>Choosing</h2>
<p>The dark theme and the light theme are two choices. The mode says which one is in use: dark, light or the system's.</p>
<p>On the web:</p>
<KeyTable rows={[
  ['j / k', 'move through the list'],
  ['/', 'filter by name'],
  ['Enter', 'use the theme'],
]} />
<ul>
  <li><strong>Web:</strong> Settings → Appearance. The choice stays in the browser.</li>
  <li><strong>Mac:</strong> in the appearance settings, open the list. Type to filter and move with the arrows.</li>
  <li><strong>Terminal:</strong> on the theme row of the appearance settings, or from the command bar.</li>
</ul>

<h2>Bringing your own</h2>
<p>A theme is a small YAML file. Three colors are enough; lumi works out the others.</p>
<pre>lumi-theme: 1
name: Pitanga
colors:
  background: "#1b1416"
  text: "#f0e4e1"
  primary: "#ff7a6b"</pre>
<ul>
  <li><strong>Mac and terminal:</strong> save it as <code>~/.config/lumi/themes/pitanga.yaml</code>. Both read the same folder, and a saved change shows right away.</li>
  <li><strong>Web:</strong> in the picker, use “Add theme…” or drop the file there. You see the theme before keeping it. It stays in that browser only.</li>
  <li>If a color turns out hard to read, lumi corrects it when drawing. Your file does not change.</li>
  <li>A book never changes your theme.</li>
</ul>

<h2>Importing from other programs</h2>
<p>The web and the Mac also read themes from iTerm, Alacritty, base16 and base24, and VS Code. Nothing leaves the device.</p>

<h2>In the terminal</h2>
<pre>lumi theme list                    <span class="c"># all of them, yours included</span>
lumi theme check pitanga.yaml      <span class="c"># says what is wrong</span>
lumi theme export dracula          <span class="c"># a starting point</span>
lumi theme credits                 <span class="c"># where the classics come from</span></pre>
