<script lang="ts">
  import { Timeline, inview } from '../lib/motion.ts';
  import { i18n } from '../i18n/i18n.svelte.ts';
  const D = i18n.m.demo; // the page re-mounts on a language change
  const T = D.tree;
  const U = i18n.m.ui;
  // The calm TUI (DESIGN-LANGUAGE §11): every state draws at once; the
  // only beats are one timer per event. On view, Ana's edit lands: the
  // accent gutter mark shows for 700 ms and "● Ana" appears in the
  // status row, static.
  let mark = $state(false);
  let ana = $state(false);
  const tl = new Timeline();
  function enter() {
    tl.clear();
    tl.at(900, () => {
      mark = true;
      ana = true;
    });
    tl.at(1600, () => (mark = false));
  }
</script>

<div class="term" use:inview={{ enter, leave: () => tl.clear(), threshold: 0.5 }} role="img" aria-label={i18n.m.landing.clients.tuiAlt}>
  <div class="bar"><span></span><span></span><span></span><em>~ — lumi</em></div>
  <div class="scr">
    <div class="cols">
      <div class="c c1">
        <div class="h">{D.book}</div>
        <div>▸ {T.diary}</div>
        <div>▸ {D.projects}</div>
        <div class="on">▸ {D.meetings}</div>
        <div>▸ {T.templates}</div>
        <div class="dim">  {T.ideas}</div>
        <div class="dim">  {T.reading}</div>
      </div>
      <div class="c c2">
        <div class="h">{D.meetings}</div>
        <div class="sel">▎{D.noteTitle}</div>
        <div>  {T.retro}</div>
      </div>
      <div class="c c3">
        <div class="t1">{D.noteTitle}</div>
        <div class="rule">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div>
        <div>{D.introShort}</div>
        <div class:gm={mark}>  <span class="mk">•</span> {D.taskDone}{ana ? D.anaTypes[0] : ''}</div>
        <div>  <span class="acc">[x]</span> <span class="dim">{D.taskOpen}</span></div>
        <div>  <span class="mk">[ ]</span> {D.taskVideo} <span class="dim">⏳ 12/12</span></div>
      </div>
    </div>
    <div class="status">
      <span class="pill">{U.normal}</span>
      <span class="path">{D.book} / {D.meetings} / {D.noteTitle}</span>
      {#if ana}<span class="peer">● {D.ana}</span>{/if}
      <span class="leg"><b>j/k</b> {U.tuiLegend.move} · <b>l</b> {U.tuiLegend.open} · <b>Space</b> {U.tuiLegend.commands} · <b>?</b> {U.tuiLegend.help}</span>
    </div>
  </div>
</div>

<style>
  .term { border-radius: 12px; overflow: hidden; background: #0f1014; box-shadow: var(--elev-3); font-family: var(--font-mono); font-size: 12px; line-height: 1.6; color: #c0caf5; }
  :global(:root[data-theme='light']) .term { background: #1d1f2b; }
  .bar { height: 28px; display: flex; align-items: center; gap: 6px; padding: 0 10px; background: #1a1b22; color: #6b7089; }
  .bar span { width: 10px; height: 10px; border-radius: 99px; background: #3b3f52; }
  .bar em { font-style: normal; font-size: 11px; margin: 0 auto; transform: translateX(-20px); }
  .scr { padding: 10px 12px 6px; }
  .cols { display: grid; grid-template-columns: 0.8fr 1fr 1.8fr; min-height: 168px; }
  .c { padding: 0 10px; border-left: 1px solid #2b2e3d; white-space: pre; overflow: hidden; }
  .c1 { border-left: 0; padding-left: 0; }
  .h { color: #6b7089; }
  .on { color: #7aa2f7; }
  .sel { color: #c0caf5; background: #262a3d; box-shadow: inset 2px 0 0 #7aa2f7; margin-left: -10px; padding-left: 8px; }
  .dim { color: #6b7089; }
  .t1 { color: #7aa2f7; font-weight: 700; }
  .rule { color: #7aa2f7; overflow: hidden; }
  .mk { color: #8089b3; }
  .acc { color: #7aa2f7; }
  .gm { box-shadow: inset 2px 0 0 #7dcfff; margin-left: -10px; padding-left: 10px; }
  .status { display: flex; gap: 10px; align-items: center; margin-top: 8px; padding-top: 6px; border-top: 1px solid #2b2e3d; font-size: 11px; color: #8089b3; white-space: nowrap; overflow: hidden; }
  .pill { background: #7aa2f7; color: #0f1014; font-weight: 700; padding: 0 6px; border-radius: 3px; }
  .path { overflow: hidden; text-overflow: ellipsis; }
  .peer { color: #f7768e; }
  .leg { margin-left: auto; }
  .leg b { color: #c0caf5; font-weight: 500; }
  @media (max-width: 640px) {
    .cols { grid-template-columns: 1fr 1.6fr; }
    .c1 { display: none; }
    .c2 { border-left: 0; padding-left: 0; }
    .sel { margin-left: 0; }
    .leg { display: none; }
    .term { font-size: 11px; }
  }
</style>
