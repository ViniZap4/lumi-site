<h1 id="doc-title" tabindex="-1">Markdown (LFM)</h1>
<p class="lede">lumi pins one dialect, <strong>LFM 1.4</strong>: CommonMark 0.31.2, plus the GFM extensions (tables, tasks, strikethrough, autolinks), plus Obsidian's conventions. Every renderer (web, Mac, terminal) maps to the same tree and passes the same test vectors.</p>

<h2>Frontmatter</h2>
<pre>---
id: v1-launch
title: v1 launch
created_at: 2026-12-01T10:00:00-03:00
updated_at: 2026-12-04T19:32:00-03:00
tags:
  - launch
---</pre>
<ul>
  <li>The file starts with exactly <code>---</code> and the block closes at the next <code>---</code>. No frontmatter is fine too: lumi keeps the file's format when saving.</li>
  <li><code>id</code> and <code>created_at</code> never change.</li>
  <li>Keys with meaning: <code>kanban-plugin</code> (board), <code>lumi</code> (role in a project), <code>lumi-view: table</code> (table over the folder), dates (<code>due</code>, <code>scheduled</code>, <code>start</code>, <code>end</code>, <code>remind</code>, <code>recurrence</code>), <code>publish</code>.</li>
</ul>

<h2>Line breaks</h2>
<p>A single break inside a paragraph becomes a line break, as in Obsidian (not on GitHub).</p>

<h2>Syntax</h2>
<div class="tablewrap"><table>
  <thead><tr><th>What</th><th>Write</th></tr></thead>
  <tbody>
    <tr><td>Link to a note</td><td class="wrap"><code>[[note]]</code>, <code>[[note|alias]]</code>, <code>[[note#Heading]]</code>, <code>[[#Heading]]</code>, <code>[[note#^id]]</code></td></tr>
    <tr><td>Links lumi writes</td><td class="wrap"><code>[Text](&lt;folder/note.md#Heading&gt;)</code> (default) or wikilink, in the “Link format” setting</td></tr>
    <tr><td>Image, video, audio, PDF</td><td class="wrap"><code>![[photo.png]]</code>, <code>![[lecture.mp4]]</code>, <code>![[sound.mp3]]</code>, <code>![[manual.pdf#page=3]]</code></td></tr>
    <tr><td>Size and alignment</td><td class="wrap"><code>![[photo.png|400|center]]</code>, <code>![[lecture.mp4|640x360|left]]</code>; alignment is a lumi extension</td></tr>
    <tr><td>YouTube, Vimeo</td><td class="wrap"><code>![](https://youtu.be/…)</code> alone on its line</td></tr>
    <tr><td>Transclusion</td><td class="wrap"><code>![[note]]</code>, <code>![[note#Heading]]</code>, <code>![[note#^id]]</code>: up to 3 levels, 20 per note, same book only</td></tr>
    <tr><td>Block id</td><td class="wrap"><code>Important paragraph ^summary</code></td></tr>
    <tr><td>Callout</td><td class="wrap"><code>&gt; [!tip]+ Title</code>; <code>+</code> opens, <code>-</code> closes</td></tr>
    <tr><td>Task</td><td class="wrap"><code>- [ ]</code>, <code>- [x]</code>, <code>- [/]</code>, <code>- [x!]</code> (<a href="/en/docs/projetos">statuses</a>)</td></tr>
    <tr><td>Highlight</td><td class="wrap"><code>==highlight==</code></td></tr>
    <tr><td>Footnote</td><td class="wrap"><code>text[^1]</code> and <code>[^1]: the note</code></td></tr>
    <tr><td>Tag</td><td class="wrap"><code>#project/lumi</code>; <code>#123</code> is not a tag</td></tr>
    <tr><td>Math</td><td class="wrap"><code>$x^2$</code>, <code>$$…$$</code> or a <code>```math</code> block</td></tr>
    <tr><td>Diagram</td><td class="wrap"><code>```mermaid</code> block</td></tr>
    <tr><td>HTML</td><td class="wrap"><code>&lt;kbd&gt;</code>, <code>&lt;br&gt;</code>; other tags are unwrapped, <code>&lt;script&gt;</code> and <code>&lt;style&gt;</code> are dropped</td></tr>
  </tbody>
</table></div>

<h3>Callouts</h3>
<p>Twelve kinds: <code>note abstract info todo tip success question warning danger example quote comment</code>, with Obsidian's aliases (<code>tldr</code>, <code>hint</code>, <code>check</code>, <code>faq</code>, <code>caution</code>, <code>bug</code>, <code>cite</code>…). Any other kind becomes <code>note</code>. Callouts can nest and sit inside lists.</p>

<h2>Reserved for later</h2>
<p>These forms are reserved and today render as text or code:</p>
<ul>
  <li><code>key:: value</code> on its own line and <code>[key:: value]</code> inline (Dataview-style fields).</li>
  <li><code>```lumi</code> blocks (queries and views) and <code>`= expr`</code> expressions.</li>
  <li><code>@&#123;YYYY-MM-DD&#125;</code> and <code>@person</code> in prose. (In tasks and cards, <code>@&#123;…&#125;</code> and <code>[due:: …]</code> are already dates.)</li>
</ul>
<p>Outside LFM: definition lists, Obsidian <code>%%…%%</code> comments and HTML attributes.</p>
