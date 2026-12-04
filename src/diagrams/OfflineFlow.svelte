<script lang="ts">
  import Box from './Box.svelte';
  import Arrow from './Arrow.svelte';
  const uid = $props.id();
</script>

<svg class="dg" viewBox="0 0 480 464" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">Offline, reconexão e linhagem</title>
  <desc id="{uid}-d">Depois do primeiro SyncStep2 a nota ganha uma réplica salva no aparelho. Sem rede, ela abre e aceita edições, contadas como pendentes. Ao reconectar, o cliente compara o crdt_epoch da réplica com o do servidor. Se for o mesmo, as edições se fundem pelo CRDT. Se for outro, nada é fundido: o texto local vira uma cópia chamada conflito offline e a nota entra vazia de novo.</desc>

  <Box x={110} y={8} w={260} h={50} cls="hi" title="1º SyncStep2" sub={['a réplica é salva no aparelho']} step={0} />
  <Arrow pts={[[240, 58], [240, 86]]} step={1} />
  <Box x={110} y={86} w={260} h={58} title="Sem rede" sub={['abre a réplica e edita normalmente', 'offline · pendente 3']} step={1} />
  <Arrow pts={[[240, 144], [240, 172]]} step={2} />
  <Box x={110} y={172} w={260} h={50} title="Reconectou" sub={['antes de tudo: confere a linhagem']} step={2} />
  <Arrow pts={[[240, 222], [240, 248]]} step={3} />
  <g data-step={3} style:--i={3}>
    <polygon points="240,248 330,282 240,316 150,282" class="box warn" />
    <text x={240} y={279} text-anchor="middle" font-weight="620">crdt_epoch</text>
    <text x={240} y={295} text-anchor="middle" class="sub">igual?</text>
  </g>
  <Arrow pts={[[150, 282], [84, 282], [84, 344]]} acc step={4} label="sim" lx={112} ly={274} />
  <Arrow pts={[[330, 282], [396, 282], [396, 344]]} step={4} label="não" lx={366} ly={274} />
  <Box x={8} y={344} w={222} h={66} cls="ok" title="Funde pelo CRDT" sub={['Step1/Step2 nos dois sentidos', 'pendente → 0 depois do ack']} step={5} />
  <Box x={250} y={344} w={222} h={66} cls="warn" title="Nunca funde" sub={['texto local vira', '“título (conflito offline)”']} step={5} />
  <text x={240} y={434} text-anchor="middle" class="sub">o epoch só muda quando a nota começa outra história:</text>
  <text x={240} y={450} text-anchor="middle" class="sub">criar, apagar e recriar, iniciar do arquivo, copiar o livro</text>
</svg>
