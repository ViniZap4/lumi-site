<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import Deploy from '../../../diagrams/Deploy.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Produção e backups</h1>
<p class="lede">O monorepo traz um compose de produção (<code>deploy/compose.prod.yaml</code>) que não publica nenhuma porta no host: cada serviço público entra na sua rede Tailscale por um sidecar próprio, com HTTPS na 443.</p>

<Figure caption="Web, API e painel cada um atrás de um sidecar; Postgres só na rede interna.">
  <Deploy />
</Figure>

<h2>Serviços</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Serviço</th><th>Papel</th></tr></thead>
  <tbody>
    <tr><td><code>postgres</code></td><td class="wrap">Postgres 16, scram-sha-256, só leitura no container, rede interna</td></tr>
    <tr><td><code>migrate</code></td><td class="wrap">roda as migrações uma vez antes do servidor (<code>LUMI_AUTO_MIGRATE=false</code> em produção)</td></tr>
    <tr><td><code>vaults-init</code></td><td class="wrap">acerta dono e permissão do volume dos livros</td></tr>
    <tr><td><code>server</code> + <code>ts-api</code></td><td class="wrap">API no loopback com <code>LUMI_REQUIRE_TLS=true</code>; API de admin em <code>:8081</code></td></tr>
    <tr><td><code>web</code> + <code>ts-web</code></td><td class="wrap">nginx com a web, construída apontando para o host https da API</td></tr>
    <tr><td><code>admin</code> + <code>ts-admin</code></td><td class="wrap">painel de admin (SvelteKit) falando com a API de admin</td></tr>
    <tr><td><code>backup</code></td><td class="wrap">sob demanda (perfil <code>ops</code>)</td></tr>
    <tr><td><code>vigia</code></td><td class="wrap">confere se cada serviço continua na rede do seu sidecar e o religa se precisar, por exemplo depois que a máquina reinicia</td></tr>
  </tbody>
</table></div>
<p>Servidor, web e painel rodam com sistema de arquivos só de leitura, <code>cap_drop: ALL</code> e <code>no-new-privileges</code>.</p>

<h2>Tailscale</h2>
<ul>
  <li>Cada serviço usa <code>network_mode: service:&lt;sidecar&gt;</code>: divide a rede com um container do Tailscale que entra na tailnet como um nó próprio.</li>
  <li>O sidecar roda com <code>TS_USERSPACE=true</code> e um <code>serve.json</code> que faz proxy de <code>https://&lt;nó&gt;:443</code> para a porta local do serviço. Funnel fica desligado.</li>
  <li>Precisa de HTTPS e MagicDNS ligados na tailnet e de um cliente OAuth com escopo de auth keys e a tag. O primeiro acesso a cada nó demora uns 20–30 s enquanto o certificado sai.</li>
</ul>
<div class="callout warning"><span class="t">Loopback não isola no modo userspace</span>Com <code>TS_USERSPACE=true</code>, o sidecar entrega qualquer conexão da tailnet, em qualquer porta, ao <code>127.0.0.1</code> do container. As portas 8081 e 3000 ficam alcançáveis em HTTP pela tailnet, a não ser que a ACL limite a tag à 443. Restrinja na ACL.</div>

<h2>Subir</h2>
<pre>export TAILNET_DOMAIN=… LUMI_DB_PASSWORD=… TS_OAUTH_SECRET=…
docker compose -f deploy/compose.prod.yaml build
docker compose -f deploy/compose.prod.yaml up -d
curl https://&lt;api&gt;/healthz      <span class="c"># &#123;"status":"ok"&#125;</span>
curl https://&lt;api&gt;/readyz       <span class="c"># também testa o banco</span></pre>

<h2>Backups</h2>
<pre>docker compose -f deploy/compose.prod.yaml run --rm backup</pre>
<p>Grava um <code>pg_dump -Fc</code> do banco e um <code>tar.gz</code> dos livros em <code>/backups</code>, mantendo os 7 mais novos de cada. Os livros entram porque o markdown no disco é a fonte da verdade.</p>
<div class="callout warning"><span class="t">Guarde a chave à parte</span>Um backup completo tem três partes: o banco, os livros e a <code>LUMI_SECRET_KEY</code>. O comando acima não copia a chave. Sem ela, os segredos dos provedores e o segundo fator não abrem depois de restaurar. Guarde-a em outro lugar, nunca junto do dump.</div>

<h3>Restaurar</h3>
<pre>docker compose -f deploy/compose.prod.yaml stop vigia server
docker compose -f deploy/compose.prod.yaml --profile ops run --rm --entrypoint sh backup -c \
  'pg_restore -h postgres -U lumi -d lumi --clean --if-exists /backups/db-&lt;data&gt;.dump'
docker run --rm -v lumi-prod_vaults:/vaults -v lumi-prod_backups:/backups:ro alpine \
  sh -c 'tar -C /vaults -xzf /backups/vaults-&lt;data&gt;.tar.gz'
<span class="c"># depois suba de novo</span></pre>
<p>Migrações nunca são revertidas sozinhas. Para conferir: <code>lumi-server migrate status</code>.</p>
<p>Ensaie a restauração de tempos em tempos. Antes de atualizar, faça um backup: para voltar uma versão, é ele que você restaura.</p>
