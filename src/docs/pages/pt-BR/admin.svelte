<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Painel e CLI de admin</h1>
<p class="lede">A administração do servidor fica fora da API pública: uma API própria em <code>/admin/v1</code>, num listener separado, um painel web que fala com ela, e a CLI do próprio binário.</p>

<h2>API de admin</h2>
<ul>
  <li>Liga com <code>LUMI_ADMIN_ADDR</code> (ex.: <code>127.0.0.1:8081</code>). Sem TLS próprio: deixe no loopback ou atrás de um proxy.</li>
  <li>Autentica com <code>Bearer lpa_…</code> (token) ou <code>Bearer lps_…</code> (sessão de admin).</li>
  <li>Tokens <code>lpa_</code> só nascem na CLI e aparecem uma vez; o banco guarda só o SHA-256. Validade padrão 30 dias, no máximo 1 ano.</li>
</ul>
<pre>lumi-server token create painel --ttl 30d
<span class="c"># no Docker:</span>
docker compose exec server /lumi-server token create painel</pre>

<p>O contrato da API está em <a href="https://github.com/ViniZap4/lumi-server/blob/main/docs/openapi/admin-v1.yaml" rel="noopener"><code>admin-v1.yaml</code></a> (OpenAPI). Dentro da v1 ela só ganha campos e rotas.</p>

<h2>Login de admin com senha</h2>
<p>Pessoas com a marca <code>server_admin</code> entram no painel com usuário e senha (o admin do primeiro boot já tem). A sessão <code>lps_</code> dura 12 h, sem renovação, com as mesmas regras de bloqueio do login normal: 10 senhas erradas bloqueiam a conta.</p>
<pre>lumi-server admin grant ana
lumi-server admin revoke ana     <span class="c"># não deixa remover o último admin</span>
lumi-server admin list</pre>

<h2>Painel</h2>
<ul>
  <li>SvelteKit no modo BFF: a credencial fica só no processo do painel; o navegador recebe um cookie <code>__Host-lumi_admin</code> (HttpOnly, SameSite=Strict, até 12 h). Reiniciar o painel desloga todo mundo.</li>
  <li>CSP com nonce e checagem de Origin em toda mudança.</li>
  <li>Seis áreas: visão geral, pessoas, livros, organização, entrada e servidor. As páginas de cada área ficam em abas, e uma lista abre os detalhes ao lado. No celular, as tabelas viram fichas.</li>
  <li>A auditoria conta cada evento numa frase e exporta CSV.</li>
</ul>
<KeyTable rows={[
  ['g + letra', 'ir a uma página'],
  ['[ / ]', 'aba anterior / seguinte'],
  ['h / l', 'menu / conteúdo'],
  ['b', 'abrir ou recolher o menu'],
  ['/', 'buscar'],
  ['f', 'dicas'],
  ['a / m', 'adicionar / mais ações'],
  ['x', 'exportar CSV', 'na auditoria'],
]} />

<h3>Cadastro aberto ou fechado</h3>
<p>Em <strong>Entrada → Políticas</strong>, escolha quem pode criar conta: qualquer pessoa com o endereço, ou só com convite. Vale na hora, sem reiniciar, e vence a variável <code>LUMI_REGISTRATION</code>. Abrir pede a sua senha de novo. Fechar não impede convites, contas criadas pelo admin nem quem entra por um provedor. Com o cadastro fechado, a web e o Mac escondem “Criar conta”.</p>
<pre>lumi-server policy set registration invite-only</pre>

<h3>O que mais dá para fazer</h3>
<ul>
  <li>Ver e mudar as pessoas de cada livro e o papel delas.</li>
  <li>Cadastrar <a href="/docs/empresas">provedores de identidade</a> e responder pedidos de acesso.</li>
  <li>Ver e parar <a href="/docs/webhooks">webhooks</a>, federações e servidores confiáveis.</li>
</ul>

<h2>CLI</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Comando</th><th>Faz</th></tr></thead>
  <tbody>
    <tr><td><code>status [--json]</code></td><td class="wrap">estado do servidor</td></tr>
    <tr><td><code>token create|list|revoke</code></td><td class="wrap">tokens <code>lpa_</code></td></tr>
    <tr><td><code>user list|show|create|password</code></td><td class="wrap">usuários</td></tr>
    <tr><td><code>user disable|enable|unlock</code></td><td class="wrap">bloquear, liberar, desbloquear</td></tr>
    <tr><td><code>user delete &lt;u&gt;</code></td><td class="wrap">apagamento (LGPD); <code>--delete-owned-vaults</code> leva os livros</td></tr>
    <tr><td><code>user mfa-reset &lt;u&gt;</code></td><td class="wrap">remove todos os segundos fatores (emergência) e encerra as sessões da pessoa</td></tr>
    <tr><td><code>session list|revoke</code></td><td class="wrap">sessões</td></tr>
    <tr><td><code>vault list|show|delete</code></td><td class="wrap">livros</td></tr>
    <tr><td><code>federation list|status|pause|resume|revoke</code></td><td class="wrap">links de federação</td></tr>
    <tr><td><code>mirror list|status|resync|pause|resume</code></td><td class="wrap">espelhos; <code>mirror promote &lt;livro&gt; --confirm</code></td></tr>
    <tr><td><code>publish enable|disable|list</code></td><td class="wrap">publicação (precisa de <code>LUMI_PUBLISH_ENABLED=true</code>)</td></tr>
    <tr><td><code>org create|show</code></td><td class="wrap">a organização (<a href="/docs/empresas">Organizações e acesso</a>)</td></tr>
    <tr><td><code>policy show|set</code></td><td class="wrap"><code>registration open|invite-only</code>, <code>password_login enabled|admin_only|disabled</code>, <code>sso_session_ttl</code></td></tr>
    <tr><td><code>secrets rotate</code></td><td class="wrap">sela os segredos de novo com uma nova <code>LUMI_SECRET_KEY</code></td></tr>
    <tr><td><code>audit [--limit] [--user] [--vault]</code></td><td class="wrap">auditoria</td></tr>
    <tr><td><code>migrate up|down N|status</code></td><td class="wrap">migrações</td></tr>
  </tbody>
</table></div>
<p>A CLI só precisa do banco e de <code>LUMI_ROOT</code> (o mesmo ambiente do servidor). Comandos destrutivos pedem que você digite o nome do alvo, ou <code>--yes</code> fora de um terminal.</p>
