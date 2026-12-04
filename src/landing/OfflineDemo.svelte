<script lang="ts">
  import { tick } from 'svelte';
  import SyncGlyph from './SyncGlyph.svelte';
  import { Timeline } from '../lib/motion.ts';

  // Two people on one note. Go offline, keep writing (pendente N), Ana
  // writes too; reconnect and both sides merge through the CRDT.
  type Line = { by: 'voce' | 'ana'; text: string; fresh?: boolean };
  const base: Line[] = [{ by: 'ana', text: 'Pauta da sexta' }];
  let mine: Line[] = $state([...base]);
  let hers: Line[] = $state([...base]);
  let online = $state(true);
  let pending = $state(0);
  let status: 'ok' | 'syncing' | 'offline' = $state('ok');
  let herStatus: 'ok' | 'syncing' = $state('ok');
  let ringMine = $state(0);
  let ringHers = $state(0);
  let exhale = $state(0);
  let n = 0;
  let anaQueued: Line[] = [];
  const tl = new Timeline();
  const mineIdeas = ['fechar a lista de mudanças', 'revisar as docs', 'testar o modo offline', 'gravar a demo'];
  const herIdeas = ['marcar a retro', 'escrever o anúncio', 'publicar o livro'];

  function clearFresh() {
    tl.at(700, () => {
      mine = mine.map((l) => ({ ...l, fresh: false }));
      hers = hers.map((l) => ({ ...l, fresh: false }));
    });
  }

  function write() {
    const text = mineIdeas[n++ % mineIdeas.length];
    mine = [...mine, { by: 'voce', text }];
    if (online) {
      status = 'syncing';
      tl.at(450, () => {
        hers = [...hers, { by: 'voce', text, fresh: true }];
        ringHers++;
        status = 'ok';
        exhale++;
        clearFresh();
      });
    } else {
      pending++;
    }
  }

  function toggle() {
    if (online) {
      online = false;
      status = 'offline';
      // Ana keeps working while you are away.
      tl.at(900, () => {
        const l: Line = { by: 'ana', text: herIdeas[anaQueued.length % herIdeas.length] };
        hers = [...hers, l];
        anaQueued = [...anaQueued, l];
      });
      return;
    }
    online = true;
    status = 'syncing';
    herStatus = 'syncing';
    tl.at(700, async () => {
      const mineNew = mine.filter((l) => l.by === 'voce' && !hers.some((h) => h.text === l.text));
      mine = [...mine, ...anaQueued.map((l) => ({ ...l, fresh: true }))];
      hers = [...hers, ...mineNew.map((l) => ({ ...l, fresh: true }))];
      anaQueued = [];
      pending = 0;
      status = 'ok';
      herStatus = 'ok';
      await tick();
      ringMine++;
      ringHers++;
      exhale++;
      clearFresh();
    });
  }
  function reset() {
    tl.clear();
    mine = [...base];
    hers = [...base];
    online = true;
    pending = 0;
    status = 'ok';
    anaQueued = [];
    n = 0;
  }
</script>

<div class="od">
  <div class="devs">
    {#each [{ who: 'Você', lines: mine, st: status, p: pending, r: ringMine, ex: exhale }, { who: 'Ana', lines: hers, st: herStatus, p: 0, r: ringHers, ex: 0 }] as d (d.who)}
      <div class="dev" class:off={d.who === 'Você' && !online}>
        <div class="top"><b>{d.who}</b><SyncGlyph status={d.st} pending={d.p} ring={d.r} exhale={d.ex} /></div>
        <ul aria-live="polite">
          {#each d.lines as l, i (i)}
            <li class:fresh={l.fresh} class:first={i === 0}><span class="who" data-by={l.by}>{l.by === 'ana' ? 'A' : 'V'}</span>{l.text}</li>
          {/each}
        </ul>
      </div>
    {/each}
  </div>
  <div class="ctl">
    <button class="btn" onclick={write}>Escrever uma linha</button>
    <button class="btn" onclick={toggle} aria-pressed={!online}>{online ? 'Ficar offline' : 'Reconectar'}</button>
    <button class="btn ghost" onclick={reset}>Recomeçar</button>
  </div>
</div>

<style>
  .od { display: grid; gap: 12px; }
  .devs { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .dev { border-radius: 12px; background: var(--color-background); box-shadow: var(--elev-2); padding: 10px 12px; min-height: 176px; transition: opacity var(--dur-fade) var(--ease); }
  .dev.off { box-shadow: var(--elev-1); }
  .top { display: flex; justify-content: space-between; align-items: center; font-size: 12.5px; margin-bottom: 6px; gap: 6px; }
  ul { font-size: 13px; line-height: 1.5; }
  li { display: flex; gap: 6px; align-items: baseline; padding: 1px 4px; margin: 0 -4px; border-radius: 5px; transition: background-color 600ms var(--ease); }
  li.first { font-weight: 650; }
  li.fresh { background-color: var(--accent-soft); transition-duration: 0ms; }
  .who { flex: none; width: 15px; height: 15px; border-radius: 99px; font-size: 9px; font-weight: 700; display: grid; place-items: center; color: #fff; transform: translateY(2px); }
  .who[data-by='ana'] { background: #c2185b; }
  .who[data-by='voce'] { background: var(--color-primary); color: var(--color-background); }
  .ctl { display: flex; flex-wrap: wrap; gap: 8px; }
  .btn { height: 34px; font-size: 13px; }
  .btn.ghost { border-color: transparent; color: var(--ink-3); }
  @media (max-width: 520px) { .devs { grid-template-columns: 1fr; } .dev { min-height: 0; } }
</style>
