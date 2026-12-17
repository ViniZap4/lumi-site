<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import Deploy from '../../../diagrams/Deploy.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Hospedar o servidor</h1>
<p class="lede">Um servidor lumi é um binário Go com Postgres ao lado e uma pasta de livros em markdown. O jeito mais curto é o Docker Compose do monorepo.</p>

<h2>Em cinco minutos (local)</h2>
<pre>git clone --recurse-submodules https://github.com/ViniZap4/lumi.git
cd lumi
cp .env.example .env        <span class="c"># troque POSTGRES_PASSWORD e LUMI_ADMIN_*</span>
docker compose up -d
<span class="c"># web:  http://localhost:3000</span>
<span class="c"># API:  http://localhost:8080</span></pre>
<p>O <code>--recurse-submodules</code> é obrigatório: o servidor compila o yrs (o CRDT em Rust) a partir de um submódulo.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Serviço</th><th>O que é</th></tr></thead>
  <tbody>
    <tr><td><code>postgres</code></td><td class="wrap">Postgres 16, volume <code>lumi-pg</code>, sem porta publicada.</td></tr>
    <tr><td><code>server</code></td><td class="wrap">lumi-server na porta <code>LUMI_PORT</code> (8080); monta <code>VAULTS_PATH</code> (<code>./vaults</code>) em <code>/vaults</code>; aplica as migrações ao subir.</td></tr>
    <tr><td><code>web</code></td><td class="wrap">nginx com o cliente web na porta <code>WEB_PORT</code> (3000).</td></tr>
  </tbody>
</table></div>
<div class="callout warning"><span class="t">A URL da API entra no build da web</span><code>VITE_LUMI_SERVER_URL</code> é fixada quando a imagem da web é construída. Mudou <code>LUMI_SERVER_URL</code>? Rode <code>docker compose build web</code>.</div>

<h2>Primeiro acesso</h2>
<ol>
  <li>Com <code>LUMI_ADMIN_USERNAME</code> e <code>LUMI_ADMIN_PASSWORD</code> definidos e a tabela de usuários vazia, o servidor cria uma conta de administrador. Isso só acontece uma vez.</li>
  <li>Entre com essa conta e crie um livro.</li>
  <li>Tire as duas variáveis do ambiente e suba de novo.</li>
  <li>Os outros entram por <strong>link de convite</strong> (<code>LUMI_REGISTRATION=invite-only</code>, o padrão). O link usa <code>LUMI_PUBLIC_BASE_URL</code>.</li>
</ol>
<p>Usuários têm de 3 a 32 caracteres <code>[a-z0-9_-]</code>; senhas, de 8 a 72 bytes, e não podem ser só números.</p>

<h2>Em produção</h2>
<Figure caption="O compose de produção: nenhuma porta no host; cada serviço público atrás de um sidecar do Tailscale.">
  <Deploy />
</Figure>
<p>O <code>deploy/compose.prod.yaml</code> do monorepo é o modelo: Postgres numa rede interna, migrações num serviço de uma vez só, containers somente leitura sem capabilities, e web, API e painel de admin cada um atrás de um sidecar do Tailscale com HTTPS na 443. Veja <a href="/docs/producao">Produção e backups</a>.</p>

<h2>Para uma organização</h2>
<p>Grupos, SSO, segundo fator e pastas restritas são opcionais e pedem alguns ajustes a mais (<code>LUMI_SECRET_KEY</code>, <code>lumi-server org create</code>, o callback do provedor). Veja <a href="/docs/empresas">Organizações e acesso</a>.</p>

<h2>Sem Docker</h2>
<pre>cd server
make libyrs                 <span class="c"># compila o yrs (precisa de Rust)</span>
docker compose up -d postgres
make migrate && make run    <span class="c"># http://localhost:8080</span></pre>
<p>Requisitos: Go 1.26 e Rust estável. Saúde: <code>GET /healthz</code> e <code>GET /readyz</code> (este também testa o banco).</p>
