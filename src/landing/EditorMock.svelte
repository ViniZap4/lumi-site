<script lang="ts">
  import { tick } from 'svelte';
  import SyncGlyph from './SyncGlyph.svelte';
  import { Spring, Timeline, inview } from '../lib/motion.ts';

  // A scripted collaborator (Ana) edits the note once when it scrolls into
  // view: her caret glides (glide spring), her words arrive with the
  // remote-edit flash and one sync ring, she ticks a task (check snap).
  // The visitor can type in the last paragraph: the mode pill turns
  // INSERIR, the glyph breathes while "bytes are in flight", then exhales.

  let page: HTMLDivElement | undefined = $state();
  let caret: HTMLDivElement | undefined = $state();
  let anchors: Record<string, HTMLSpanElement | undefined> = $state({});

  let ana = $state(false);
  let tag = $state(false);
  let inserted = $state('');
  let flash = $state(false);
  let checked = $state(false);
  let ring = $state(0);
  let exhale = $state(0);
  let status: 'ok' | 'syncing' = $state('ok');
  let mode: 'NORMAL' | 'INSERIR' = $state('NORMAL');
  let played = $state(false);
  let lastRing = 0;

  const tl = new Timeline();
  const pos = { x: 0, y: 0 };
  const apply = () => {
    if (caret) caret.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
  };
  const sx = new Spring(0, (v) => ((pos.x = v), apply()));
  const sy = new Spring(0, (v) => ((pos.y = v), apply()));

  function at(name: string): [number, number] {
    const a = anchors[name];
    if (!a || !page) return [0, 0];
    const r = a.getBoundingClientRect();
    const p = page.getBoundingClientRect();
    return [r.left - p.left, r.top - p.top];
  }
  function glideTo(name: string) {
    const [x, y] = at(name);
    sx.set(x, 'glide');
    sy.set(y, 'glide');
  }
  function jumpTo(name: string) {
    const [x, y] = at(name);
    sx.jump(x);
    sy.jump(y);
  }
  function pulse() {
    // ≤ 1 pulse per 4 s per source (attention budget, §6.11).
    const now = performance.now();
    if (now - lastRing < 4000) return;
    lastRing = now;
    ring++;
  }
  let tagTimer = 0;
  function showTag() {
    tag = true;
    clearTimeout(tagTimer);
    tagTimer = window.setTimeout(() => (tag = false), 1500);
  }

  function play() {
    if (played) return;
    played = true;
    tl.clear();
    tl.at(400, () => {
      ana = true;
      jumpTo('a0');
      showTag();
    });
    tl.at(1300, () => {
      glideTo('a1');
      showTag();
    });
    [' — revisar', ' com a', ' equipe'].forEach((chunk, i) => {
      tl.at(2100 + i * 260, async () => {
        inserted += chunk;
        flash = true;
        pulse();
        await tick();
        jumpTo('a1'); // document changes shift carets instantly
        showTag();
      });
    });
    tl.at(2100 + 2 * 260 + 700, () => (flash = false));
    tl.at(4300, () => {
      glideTo('a2');
      showTag();
    });
    tl.at(5000, () => {
      checked = true;
      pulse();
      showTag();
    });
  }
  function replay() {
    tl.clear();
    ana = false;
    inserted = '';
    checked = false;
    flash = false;
    played = false;
    lastRing = 0;
    tick().then(play);
  }

  let typing = 0;
  function onInput() {
    mode = 'INSERIR';
    status = 'syncing';
    clearTimeout(typing);
    typing = window.setTimeout(() => {
      status = 'ok';
      exhale++;
    }, 700);
  }
  function onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') (e.currentTarget as HTMLElement).blur();
    if (e.key === 'Enter') e.preventDefault();
  }
</script>

<div class="win" use:inview={{ enter: play, threshold: 0.5 }}>
  <div class="page" bind:this={page}>
    <h3>Lançamento da v1</h3>
    <p>Notas da reunião de terça. Cada pessoa tem o mesmo arquivo <code>.md</code> no próprio disco.<span bind:this={anchors.a0}></span></p>
    <ul>
      <li>Fechar a lista de mudanças<span class="ins" class:flash>{inserted}</span><span bind:this={anchors.a1}></span></li>
      <li class="task" class:done={checked}>
        <span class="box" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.5 6.2 5 8.6 9.6 3.6" /></svg></span><span bind:this={anchors.a2}></span>Escrever o anúncio
      </li>
      <li>Gravar o vídeo da demo</li>
    </ul>
    <div
      class="mine"
      contenteditable="true"
      role="textbox"
      tabindex="0"
      aria-label="Escreva aqui: é uma demonstração, nada é enviado"
      data-ph="Escreva aqui. Você também está na nota."
      oninput={onInput}
      onfocus={() => (mode = 'INSERIR')}
      onblur={() => (mode = 'NORMAL')}
      onkeydown={onKey}
    ></div>
    <div class="caret" class:on={ana} bind:this={caret} aria-hidden="true">
      <span class="tag" class:show={tag}>Ana</span>
    </div>
  </div>
  <div class="margin">
    <span class="pill" data-mode={mode}>{mode}</span>
    <span class="crumbs">Equipe <i>/</i> reuniões <i>/</i> <b>Lançamento da v1</b></span>
    <span class="view">ler · <b>ao vivo</b> · fonte</span>
    {#if ana}<span class="peer" title="Ana está na nota">A</span>{/if}
    <SyncGlyph {status} {ring} {exhale} />
  </div>
  <button class="replay" onclick={replay} aria-label="Ver a Ana editar de novo" hidden={!played}>↻ de novo</button>
</div>

<style>
  .win {
    position: relative;
    border-radius: 14px;
    background: var(--color-background);
    box-shadow: var(--elev-3);
    overflow: hidden;
    text-align: left;
  }
  .page {
    position: relative;
    padding: 26px 26px 18px;
    font-size: 15.5px;
    line-height: 1.62;
    color: var(--ink-1);
    min-height: 296px;
  }
  h3 { font-size: 1.45em; font-weight: 680; letter-spacing: -0.02em; line-height: 1.2; margin-bottom: 0.5em; padding-bottom: 0.35em; border-bottom: 1px solid var(--hairline-soft); }
  p { margin: 0.6em 0; }
  code { font-size: 0.86em; padding: 0.08em 0.32em; border-radius: 5px; background: var(--surface-2); }
  ul { padding-left: 1.3em; list-style: disc; }
  li { margin: 0.25em 0; }
  li::marker { color: var(--ink-3); }
  .ins { border-radius: 3px; transition: background-color 600ms var(--ease); }
  .ins.flash { background-color: var(--accent-soft); transition-duration: 0ms; }
  .task { list-style: none; position: relative; }
  .task .box {
    position: absolute; left: -1.3em; top: 0.32em; width: 0.95em; height: 0.95em; border-radius: 0.28em;
    border: 1.5px solid var(--ink-3); display: grid; place-items: center;
    transition: background var(--dur-fade) var(--ease), border-color var(--dur-fade) var(--ease);
  }
  .task .box svg { width: 80%; height: 80%; fill: none; stroke: var(--color-background); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; transform: scale(0); transition: transform var(--spring-snappy-ms) var(--spring-snappy); }
  .task.done .box { background: var(--accent); border-color: var(--accent); }
  .task.done .box svg { transform: scale(1); }
  .task.done { color: var(--ink-3); text-decoration: line-through; text-decoration-color: var(--ink-4); }
  .mine { min-height: 1.6em; outline: none; border-radius: 6px; margin-top: 0.9em; padding: 2px 6px; margin-left: -6px; box-shadow: inset 2px 0 0 transparent; transition: box-shadow var(--dur-fade) var(--ease), background var(--dur-fade) var(--ease); }
  .mine:empty::before { content: attr(data-ph); color: var(--ink-4); }
  .mine:focus { background: var(--accent-wash); box-shadow: inset 2px 0 0 var(--mode-insert); }
  .mine:focus:empty::before { color: var(--ink-3); }

  .caret {
    --peer: #f7768e;
    position: absolute; left: 0; top: 0; width: 2px; height: 1.45em; margin-top: 0.1em;
    background: var(--peer); border-radius: 1px; opacity: 0; pointer-events: none;
    transition: opacity var(--dur-fade) var(--ease);
    will-change: transform;
  }
  :global(:root[data-theme='light']) .caret { --peer: #c2185b; }
  .caret.on { opacity: 1; }
  .caret::before { content: ''; position: absolute; left: -2px; top: -3px; width: 6px; height: 6px; border-radius: 99px; background: var(--peer); }
  .tag {
    position: absolute; left: -1px; top: calc(100% + 2px); padding: 1px 6px; border-radius: 5px;
    background: var(--peer); color: #fff; font-size: 11px; font-weight: 600; white-space: nowrap;
    transform-origin: top left; transform: scale(0.55); opacity: 0;
    transition: transform var(--spring-glide-ms) var(--spring-glide), opacity var(--dur-exit) var(--ease);
  }
  .tag.show { transform: scale(1); opacity: 1; transition: transform var(--spring-glide-ms) var(--spring-glide), opacity var(--dur-fade) var(--ease); }

  .margin {
    display: flex; align-items: center; gap: 10px; height: 30px; padding: 0 12px;
    border-top: 1px solid var(--hairline-soft); font-size: 11.5px; color: var(--ink-3); font-variant-numeric: tabular-nums;
  }
  .pill {
    padding: 1px 7px; border-radius: 5px; font-size: 10.5px; font-weight: 650; letter-spacing: 0.04em;
    color: var(--color-background); background: var(--mode-normal); transition: background 320ms var(--ease);
  }
  .pill[data-mode='INSERIR'] { background: var(--mode-insert); }
  .crumbs { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .crumbs i { font-style: normal; color: var(--ink-4); margin: 0 2px; }
  .crumbs b, .view b { font-weight: 560; color: var(--ink-2); }
  .view { margin-left: auto; white-space: nowrap; }
  .peer {
    width: 18px; height: 18px; border-radius: 99px; display: grid; place-items: center; flex: none;
    background: #f7768e; color: #fff; font-size: 10px; font-weight: 700;
    animation: pop var(--spring-glide-ms) var(--spring-glide);
  }
  :global(:root[data-theme='light']) .peer { background: #c2185b; }
  @keyframes pop { from { transform: scale(0.55); opacity: 0; } }
  .replay {
    position: absolute; top: 10px; right: 10px; height: 24px; padding: 0 8px; border-radius: 6px;
    font-size: 11.5px; color: var(--ink-3); background: var(--surface-1); border: 1px solid var(--hairline-soft); cursor: pointer;
  }
  .replay:hover { color: var(--ink-1); }
  .replay[hidden] { display: none; }
  @media (max-width: 520px) {
    .page { padding: 20px 18px 14px; font-size: 15px; min-height: 340px; }
    .view { display: none; }
    .crumbs { margin-right: auto; }
  }
  @media (prefers-reduced-motion: reduce) { .peer { animation: none; } }
</style>
