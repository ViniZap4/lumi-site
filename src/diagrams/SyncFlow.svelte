<script lang="ts">
  import Arrow from './Arrow.svelte';
  const uid = $props.id();
  const C = 92;
  const S = 388;
  // [direction, label, detail, accent]
  const steps: [1 | -1 | 0, string, string, boolean][] = [
    [1, 'POST …/ws-ticket {mode}', 'edit ou read', false],
    [-1, '{ticket, crdt_epoch}', 'uso único, vale 30 s', false],
    [1, 'WS ?ticket=… com Y.Doc vazio', 'nunca semeia texto local', true],
    [-1, 'SyncStep1 (state vector)', '', false],
    [1, 'SyncStep1 + SyncStep2', '', false],
    [-1, 'SyncStep2: o que falta', 'agora sim: AO VIVO', true],
    [0, 'edições como operações em intervalos', 'nunca “substituir tudo”', true],
  ];
  const y0 = 74;
  const dy = 42;
</script>

<svg class="dg" viewBox="0 0 480 {y0 + steps.length * dy + 20}" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">Como um cliente entra numa nota ao vivo</title>
  <desc id="{uid}-d">O cliente pede um ticket de WebSocket, recebe o ticket e o crdt_epoch da nota, abre o socket com um documento Yjs vazio, troca SyncStep1 e SyncStep2 com o servidor e só depois de receber o SyncStep2 passa a editar, sempre com operações mínimas em intervalos.</desc>

  <g data-step={0} style:--i={0}>
    <rect x={C - 66} y={10} width={132} height={40} rx={10} class="box hi" />
    <text x={C} y={35} text-anchor="middle" font-weight="620">Cliente</text>
    <rect x={S - 66} y={10} width={132} height={40} rx={10} class="box" />
    <text x={S} y={35} text-anchor="middle" font-weight="620">Servidor</text>
  </g>
  <line x1={C} x2={C} y1={50} y2={y0 + steps.length * dy} class="ln dash" />
  <line x1={S} x2={S} y1={50} y2={y0 + steps.length * dy} class="ln dash" />

  {#each steps as [dir, label, detail, acc], i (i)}
    {@const y = y0 + i * dy}
    {#if dir === 0}
      <Arrow pts={[[C + 4, y + 2], [S - 4, y + 2]]} both acc step={i + 1} label={label} lx={240} ly={y - 6} />
    {:else}
      <Arrow pts={dir === 1 ? [[C + 4, y + 2], [S - 4, y + 2]] : [[S - 4, y + 2], [C + 4, y + 2]]} {acc} step={i + 1} label={label} lx={240} ly={y - 6} />
    {/if}
    {#if detail}<text x={240} y={y + 17} text-anchor="middle" class="sub" class:acc-t={acc}>{detail}</text>{/if}
  {/each}
</svg>
