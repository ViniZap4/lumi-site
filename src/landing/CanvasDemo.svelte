<script lang="ts">
  import { inview } from '../lib/motion.ts';

  // A JSON Canvas you can drag (pointer) or nudge (focus + arrows, 20-unit
  // grid like the app). Edges follow; on first view the nodes pop in a
  // ripple and the edges draw from their source.
  type N = { id: string; x: number; y: number; w: number; h: number; text: string; sub?: string; kind: 'text' | 'file' | 'group' };
  let nodes: N[] = $state([
    { id: 'n1', x: 20, y: 30, w: 150, h: 64, text: 'Ideia', sub: 'publicar as docs', kind: 'text' },
    { id: 'n2', x: 230, y: 20, w: 170, h: 76, text: 'Lançamento.md', sub: '#Objetivos', kind: 'file' },
    { id: 'n3', x: 90, y: 150, w: 160, h: 64, text: 'Roteiro da demo', sub: '📅 2026-12-10', kind: 'text' },
    { id: 'n4', x: 300, y: 160, w: 130, h: 56, text: 'Retro', sub: 'reuniões/', kind: 'file' },
  ]);
  const edges = [
    { from: 'n1', to: 'n2', label: 'detalha' },
    { from: 'n1', to: 'n3', label: '' },
    { from: 'n2', to: 'n4', label: 'depois' },
  ];
  let svg: SVGSVGElement | undefined = $state();
  let drag: { id: string; dx: number; dy: number } | null = null;

  function byId(id: string) {
    return nodes.find((n) => n.id === id)!;
  }
  function path(a: N, b: N): string {
    const ax = a.x + a.w / 2, ay = a.y + a.h / 2, bx = b.x + b.w / 2, by = b.y + b.h / 2;
    const horiz = Math.abs(bx - ax) > Math.abs(by - ay);
    const s = horiz ? [ax + Math.sign(bx - ax) * a.w / 2, ay] : [ax, ay + Math.sign(by - ay) * a.h / 2];
    const t = horiz ? [bx - Math.sign(bx - ax) * b.w / 2, by] : [bx, by - Math.sign(by - ay) * b.h / 2];
    const c = horiz ? [[(s[0] + t[0]) / 2, s[1]], [(s[0] + t[0]) / 2, t[1]]] : [[s[0], (s[1] + t[1]) / 2], [t[0], (s[1] + t[1]) / 2]];
    return `M${s[0]},${s[1]} C${c[0][0]},${c[0][1]} ${c[1][0]},${c[1][1]} ${t[0]},${t[1]}`;
  }
  function end(a: N, b: N): [number, number, number] {
    const ax = a.x + a.w / 2, ay = a.y + a.h / 2, bx = b.x + b.w / 2, by = b.y + b.h / 2;
    const horiz = Math.abs(bx - ax) > Math.abs(by - ay);
    if (horiz) return [bx - Math.sign(bx - ax) * b.w / 2, by, bx > ax ? 0 : 180];
    return [bx, by - Math.sign(by - ay) * b.h / 2, by > ay ? 90 : -90];
  }
  function pt(e: PointerEvent): [number, number] {
    const r = svg!.getBoundingClientRect();
    const k = 440 / r.width;
    return [(e.clientX - r.left) * k, (e.clientY - r.top) * k];
  }
  function down(e: PointerEvent, n: N) {
    const [x, y] = pt(e);
    drag = { id: n.id, dx: x - n.x, dy: y - n.y };
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  }
  function moveP(e: PointerEvent) {
    if (!drag) return;
    const [x, y] = pt(e);
    const n = byId(drag.id);
    n.x = Math.max(0, Math.min(440 - n.w, x - drag.dx));
    n.y = Math.max(0, Math.min(240 - n.h, y - drag.dy));
  }
  function up() {
    if (!drag) return;
    const n = byId(drag.id);
    n.x = Math.round(n.x / 20) * 20;
    n.y = Math.round(n.y / 20) * 20;
    n.x = Math.max(0, Math.min(440 - n.w, n.x));
    n.y = Math.max(0, Math.min(240 - n.h, n.y));
    drag = null;
  }
  function key(e: KeyboardEvent, n: N) {
    const d: Record<string, [number, number]> = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20], H: [-20, 0], L: [20, 0], K: [0, -20], J: [0, 20] };
    const m = d[e.key];
    if (!m) return;
    e.preventDefault();
    n.x = Math.max(0, Math.min(440 - n.w, n.x + m[0]));
    n.y = Math.max(0, Math.min(240 - n.h, n.y + m[1]));
  }
</script>

<div class="cv" use:inview={{ threshold: 0.5 }}>
  <svg bind:this={svg} viewBox="0 0 440 240" class="dg" role="group" aria-label="Canvas de demonstração: arraste os nós ou foque e use as setas" onpointermove={moveP} onpointerup={up} onpointercancel={up}>
    <defs>
      <pattern id="cv-grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.8" class="gd" /></pattern>
    </defs>
    <rect width="440" height="240" fill="url(#cv-grid)" />
    {#each edges as ed, i (i)}
      {@const a = byId(ed.from)}
      {@const b = byId(ed.to)}
      {@const [ex, ey, ang] = end(a, b)}
      <g class="edge" style:--i={i}>
        <path d={path(a, b)} class="ln acc" pathLength="1" />
        <polygon points="0,0 -7,-3.5 -7,3.5" class="ah acc" transform="translate({ex},{ey}) rotate({ang})" />
        {#if ed.label}<text x={(a.x + a.w / 2 + b.x + b.w / 2) / 2} y={(a.y + a.h / 2 + b.y + b.h / 2) / 2 - 6} text-anchor="middle" class="lbl">{ed.label}</text>{/if}
      </g>
    {/each}
    {#each nodes as n, i (n.id)}
      <g
        class="node"
        style:--i={i}
        transform="translate({n.x},{n.y})"
        tabindex="0"
        role="button"
        aria-label="{n.text}, nó {n.kind === 'file' ? 'de arquivo' : 'de texto'}"
        onpointerdown={(e) => down(e, n)}
        onkeydown={(e) => key(e, n)}
      >
        <g class="pop" style="transform-origin: {n.w / 2}px {n.h / 2}px">
          <rect width={n.w} height={n.h} rx="12" class="box" class:hi={n.kind === 'file'} />
          <text x="12" y={n.h / 2 - 2} font-weight="620">{n.kind === 'file' ? '▤ ' : ''}{n.text}</text>
          {#if n.sub}<text x="12" y={n.h / 2 + 15} class="sub">{n.sub}</text>{/if}
        </g>
      </g>
    {/each}
  </svg>
</div>
<p class="hint">Arraste um nó, ou foque e use as setas. No disco: um <code>.canvas</code> em JSON Canvas 1.0.</p>

<style>
  .cv { border-radius: 14px; background: var(--surface-sunk); padding: 8px; touch-action: none; }
  .gd { fill: var(--ink-4); }
  .node { cursor: grab; outline: none; }
  .node:active { cursor: grabbing; }
  .node:focus-visible rect { stroke: var(--accent); stroke-width: 2; }
  .node .box { filter: drop-shadow(0 2px 4px rgb(var(--shadow-rgb) / 0.25)); }
  .node text { font-size: 12.5px; }
  .node .sub { font-size: 11px; }
  .pop { transform-box: view-box; transform: scale(0.6) translateY(14px); opacity: 0; transition: transform var(--spring-bouncy-ms) var(--spring-bouncy) calc(var(--i) * 28ms), opacity var(--dur-fade) var(--ease) calc(var(--i) * 28ms); }
  .edge .ln { stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset var(--spring-soft-ms) var(--spring-soft) calc(200ms + var(--i) * 80ms); }
  .edge .ah, .edge text { opacity: 0; transition: opacity var(--dur-fade) var(--ease) calc(500ms + var(--i) * 80ms); }
  .cv:global([data-seen]) .pop { transform: none; opacity: 1; }
  .cv:global([data-seen]) .edge .ln { stroke-dashoffset: 0; }
  .cv:global([data-seen]) .edge .ah, .cv:global([data-seen]) .edge text { opacity: 1; }
  .hint { margin-top: 10px; font-size: 12.5px; color: var(--ink-3); }
  .hint code { font-size: 11.5px; padding: 1px 4px; border-radius: 4px; background: var(--surface-2); color: var(--ink-2); }
  @media (prefers-reduced-motion: reduce) {
    .pop { transform: none; opacity: 1; }
    .edge .ln { stroke-dasharray: none; stroke-dashoffset: 0; }
    .edge .ah, .edge text { opacity: 1; }
  }
</style>
