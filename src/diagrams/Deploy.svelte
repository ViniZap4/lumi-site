<script lang="ts">
  import Box from './Box.svelte';
  import Arrow from './Arrow.svelte';
  const uid = $props.id();
</script>

<svg class="dg" viewBox="0 0 480 486" role="img" aria-labelledby="{uid}-t {uid}-d">
  <title id="{uid}-t">Hospedagem com Docker Compose e Tailscale</title>
  <desc id="{uid}-d">Seus aparelhos acessam o lumi por HTTPS na porta 443 de uma rede Tailscale. Num host com Docker Compose, cada serviço público, web, API e painel de admin, divide a rede com um sidecar do Tailscale e não publica portas no host. A API fala com o Postgres numa rede interna e grava as notas num volume. Um serviço de backup sob demanda salva o banco e os livros, mantendo as sete cópias mais recentes.</desc>

  <Box x={90} y={8} w={300} h={50} title="seus aparelhos" sub={['web, Mac, terminal · HTTPS 443']} step={0} />
  <Arrow pts={[[150, 58], [96, 108]]} acc step={1} />
  <Arrow pts={[[240, 58], [240, 108]]} acc step={1} />
  <Arrow pts={[[330, 58], [384, 108]]} acc step={1} />
  <text x={250} y={90} class="lbl" data-step={1} style:--i={1}>tailnet</text>

  <rect x={6} y={100} width={468} height={370} rx={14} class="box dash" />
  <text x={20} y={124} font-weight="620" class="mono" data-step={2} style:--i={2}>docker compose</text>
  <text x={460} y={124} text-anchor="end" class="sub" data-step={2} style:--i={2}>nenhuma porta publicada no host</text>

  {#each [['web', 'nginx :80', 18], ['API', 'lumi-server :8080', 166], ['admin', 'painel :3000', 314]] as [t, s, x], i (t)}
    <g data-step={2} style:--i={2}>
      <rect x={Number(x)} y={138} width={148} height={26} rx={7} class="box alt" />
      <text x={Number(x) + 74} y={155} text-anchor="middle" class="sub">sidecar tailscale</text>
    </g>
    <Box x={Number(x)} y={170} w={148} h={54} cls={i === 1 ? 'hi' : ''} title={String(t)} sub={[String(s)]} step={3} />
  {/each}
  <Arrow pts={[[240, 224], [240, 254], [120, 254], [120, 280]]} step={4} />
  <Arrow pts={[[240, 254], [360, 254], [360, 280]]} acc step={4} />
  <Arrow pts={[[314, 197], [240, 197]]} dash step={4} />
  <text x={277} y={190} text-anchor="middle" class="lbl" data-step={4} style:--i={4}>:8081</text>

  <Box x={30} y={280} w={180} h={58} title="Postgres 16" sub={['rede interna']} step={5} />
  <Box x={270} y={280} w={180} h={58} cls="ok" title="volume vaults" sub={['os livros em markdown']} step={5} />
  <Arrow pts={[[120, 338], [200, 380]]} dash step={6} />
  <Arrow pts={[[360, 338], [280, 380]]} dash step={6} />
  <Box x={140} y={380} w={200} h={70} cls="warn" title="backup (sob demanda)" sub={['pg_dump + tar dos livros', 'guarda as 7 mais novas']} step={6} />
</svg>
