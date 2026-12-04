<script lang="ts">
  import Box from './Box.svelte';
  import Arrow from './Arrow.svelte';
  const uid = $props.id();
</script>

<svg class="dg" viewBox="0 0 480 520" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">Como um agente de IA escreve num livro</title>
  <desc id="{uid}-d">O agente chama a API com um token lpk_ e o cabeçalho Lumi-Agent-Run. O que ele pode fazer é a interseção do papel da pessoa no livro, do escopo do token e da política de IA do livro, menos um piso fixo que agentes nunca tocam, como membros, papéis e convites. Escritas comuns viram um changeset com origem ai e podem ser desfeitas. Escritas destrutivas, ou de uma execução que leu conteúdo compartilhado, param com needs_confirmation até uma pessoa aprovar pela web, pelo Mac ou pelo terminal em até 120 segundos.</desc>

  <Box x={90} y={8} w={300} h={52} title="agente (ex.: Claude via lumi mcp)" sub={['Bearer lpk_… · Lumi-Agent-Run']} step={0} />
  <Arrow pts={[[240, 60], [240, 84]]} step={1} />

  <g data-step={1} style:--i={1}>
    <circle cx={194} cy={146} r={56} class="box hi" opacity="0.9" />
    <circle cx={286} cy={146} r={56} class="box alt" opacity="0.9" />
    <circle cx={240} cy={204} r={56} class="box ok" opacity="0.9" />
    <text x={170} y={132} text-anchor="middle" font-weight="600">papel</text>
    <text x={312} y={132} text-anchor="middle" font-weight="600">token</text>
    <text x={240} y={236} text-anchor="middle" font-weight="600">ai_policy</text>
    <text x={240} y={168} text-anchor="middle" font-weight="680" class="acc-t">∩</text>
  </g>
  <text x={36} y={110} class="sub" data-step={1} style:--i={1}>no livro</text>
  <text x={444} y={110} text-anchor="end" class="sub" data-step={1} style:--i={1}>read ⊂ write ⊂ destructive</text>
  <text x={444} y={226} text-anchor="end" class="sub" data-step={1} style:--i={1}>off · read · allowed</text>
  <text x={36} y={226} class="sub" data-step={1} style:--i={1}>− piso fixo: membros,</text>
  <text x={36} y={240} class="sub" data-step={1} style:--i={1}>papéis, convites, admin</text>

  <Arrow pts={[[200, 262], [118, 300]]} acc step={2} label="escrita comum" lx={150} ly={272} anchor="end" />
  <Arrow pts={[[280, 262], [362, 300]]} step={2} label="destrutiva ou contaminada" lx={330} ly={272} anchor="start" />

  <Box x={8} y={300} w={220} h={72} cls="ok" title="aplica" sub={['changeset com origem ai:mcp', '“Desfazer alteração da IA”']} step={3} />
  <Box x={252} y={300} w={220} h={72} cls="warn" title="409 needs_confirmation" sub={['evento ai.confirm no feed', 'vale 120 s']} step={3} />
  <Arrow pts={[[362, 372], [362, 400]]} step={4} />
  <Box x={252} y={400} w={220} h={66} cls="hi" title="uma pessoa aprova" sub={['web, Mac ou terminal (tty)', 'nunca o próprio agente']} step={4} />
  <Arrow pts={[[252, 433], [180, 433], [118, 372]]} acc step={5} label="reenvia com confirm_token" lx={150} ly={452} anchor="middle" />
  <text x={240} y={500} text-anchor="middle" class="sub">contaminada = a execução leu um livro compartilhado ou conteúdo externo</text>
</svg>
