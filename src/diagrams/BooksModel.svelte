<script lang="ts">
  import Box from './Box.svelte';
  import Arrow from './Arrow.svelte';
  const uid = $props.id();
  const rows: [string, string, string, boolean][] = [
    ['Pessoal', 'local', 'só uma pasta no disco', false],
    ['Equipe', 'ligado', 'ana @ casa.example', true],
    ['Cliente X', 'ligado', 'ana @ trabalho.example', true],
  ];
</script>

<svg class="dg" viewBox="0 0 480 452" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">Contas, livros, espelhos e publicação</title>
  <desc id="{uid}-d">No aparelho, cada conta é um par servidor e usuário, e cada livro é local, só uma pasta, ou ligado a uma conta. O livro Equipe está ligado à conta ana em casa.example; o livro Cliente X à conta ana em trabalho.example. O servidor casa.example envia, só de ida, um espelho somente leitura para outro servidor, que pode publicar as notas permitidas para leitura anônima em /p/slug.</desc>

  <rect x={6} y={6} width={468} height={168} rx={14} class="box dash" />
  <text x={20} y={28} font-weight="620">Seu aparelho</text>
  <text x={460} y={28} text-anchor="end" class="sub mono">~/.config/lumi/books.yaml</text>
  {#each rows as [name, kind, who, bound], i (i)}
    {@const y = 42 + i * 42}
    <g data-step={i} style:--i={i}>
      <rect x={18} y={y} width={444} height={34} rx={8} class="box" class:hi={bound} />
      {#if bound}<circle cx={36} cy={y + 17} r={4} class="dot" />{:else}<path d="M30 {y + 12}h5l2 2h7v9h-14z" fill="none" stroke="currentColor" class="ln" />{/if}
      <text x={52} y={y + 21} font-weight="600">{name}</text>
      <text x={150} y={y + 21} class="sub">{kind}</text>
      <text x={448} y={y + 21} text-anchor="end" class="sub mono">{who}</text>
    </g>
  {/each}

  <Arrow pts={[[120, 174], [120, 212]]} acc both step={3} label="Equipe" lx={128} ly={198} anchor="start" />
  <Arrow pts={[[380, 174], [380, 212]]} acc both step={3} label="Cliente X" lx={388} ly={198} anchor="start" />

  <Box x={30} y={212} w={180} h={58} cls="hi" title="casa.example" sub={['conta ana · livro Equipe']} step={4} />
  <Box x={290} y={212} w={180} h={58} title="trabalho.example" sub={['conta ana · livro Cliente X']} step={4} />

  <Arrow pts={[[120, 270], [120, 312]]} dash step={5} label="espelho · só de ida" lx={130} ly={296} anchor="start" />
  <Box x={30} y={312} w={180} h={58} cls="alt" title="espelho.example" sub={['somente leitura']} step={5} />
  <Arrow pts={[[210, 341], [290, 341]]} step={6} label="publica" lx={250} ly={333} />
  <Box x={290} y={312} w={180} h={58} title="/p/<slug>" sub={['leitura anônima', 'sem cookies, sem conta']} step={6} />
  <text x={240} y={402} text-anchor="middle" class="sub">conta = servidor + usuário: várias contas, até no mesmo servidor</text>
  <text x={240} y={420} text-anchor="middle" class="sub">o dono escolhe o que pode ser publicado; o resto nunca sai de casa</text>
</svg>
