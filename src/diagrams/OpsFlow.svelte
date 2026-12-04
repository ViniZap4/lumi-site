<script lang="ts">
  import Box from './Box.svelte';
  import Arrow from './Arrow.svelte';
  const uid = $props.id();
</script>

<svg class="dg" viewBox="0 0 480 470" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">A camada de operações lumi-ops/1</title>
  <desc id="{uid}-d">Uma operação com argumentos, por exemplo mover um cartão, passa por um planejador puro que recebe o texto e devolve as edições mínimas, o inverso e o resultado. Um cliente ao vivo aplica as edições numa transação Yjs, que vira um passo de desfazer. Sem sessão ao vivo, o executor do servidor valida, confere permissões, aplica numa transação e grava um changeset com o inverso; reverter o changeset desfaz a mudança.</desc>

  <Box x={110} y={8} w={260} h={52} title="card.move" sub={['{ to: "Feito" } + endereço do cartão']} mono step={0} />
  <Arrow pts={[[240, 60], [240, 86]]} step={1} />
  <Box x={70} y={86} w={340} h={56} cls="hi" title="plan(text, args, ctx)" sub={['puro, determinístico, igual em Go, TS e Swift']} mono step={1} />
  <Arrow pts={[[240, 142], [240, 168]]} step={2} />
  <Box x={70} y={168} w={340} h={52} title={"{ edits, inverse, result }"} sub={['edições mínimas em UTF-16, nunca substituir tudo']} mono step={2} />

  <Arrow pts={[[160, 220], [120, 256]]} acc step={3} label="ao vivo" lx={130} ly={240} anchor="end" />
  <Arrow pts={[[320, 220], [360, 256]]} step={3} label="sem sessão" lx={350} ly={240} anchor="start" />

  <Box x={8} y={256} w={224} h={84} cls="ok" title="cliente ao vivo" sub={['uma transação Yjs', 'origem lumi:op', '= um passo de desfazer']} step={4} />
  <Box x={248} y={256} w={224} h={84} title="POST /ops (executor)" sub={['valida o esquema', 'papel ∩ token ∩ IA', 'trava a sala, uma transação']} step={4} />
  <Arrow pts={[[360, 340], [360, 368]]} step={5} />
  <Box x={248} y={368} w={224} h={58} title="changeset" sub={['inverso guardado 30 dias', 'origem op:web, ai:mcp…']} step={5} />
  <Arrow pts={[[248, 397], [200, 397]]} acc step={6} />
  <Box x={8} y={368} w={192} h={58} cls="hi" title="Desfazer" sub={['POST /changesets/:id/revert']} step={6} />
  <text x={240} y={454} text-anchor="middle" class="sub">endereços por conteúdo: se o alvo mudou, 409 e nada é adivinhado</text>
</svg>
