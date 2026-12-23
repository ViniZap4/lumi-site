<script lang="ts">
  const groups: [string, [string, string, string][]][] = [
    ['Essenciais', [
      ['LUMI_DATABASE_URL', '— (obrigatória)', 'URL do Postgres'],
      ['LUMI_ROOT', '— (a imagem usa /vaults)', 'pasta raiz dos livros'],
      ['LUMI_PORT', '8080', 'porta da API pública'],
      ['LUMI_BIND_ADDR', '0.0.0.0', 'endereço de escuta'],
      ['LUMI_REQUIRE_TLS', 'true', 'recusa subir fora do loopback sem TLS na frente; use false só se o TLS termina antes (o Compose local usa false)'],
      ['LUMI_ALLOWED_ORIGINS', 'vazio', 'origens CORS (CSV); também valem para o WebSocket'],
      ['LUMI_PUBLIC_BASE_URL', 'vazio', 'identidade na federação e base dos links de convite'],
      ['LUMI_SERVER_NAME', 'host da URL pública', 'nome exibido'],
      ['LUMI_WEB_BASE_URL', 'a primeira de LUMI_ALLOWED_ORIGINS', 'endereço do cliente web, usado na página que aprova o login do terminal'],
    ]],
    ['Contas e privacidade', [
      ['LUMI_REGISTRATION', 'invite-only', 'valor inicial do cadastro (invite-only ou open); o que for escolhido no painel vence'],
      ['LUMI_ADMIN_USERNAME / _PASSWORD', 'vazio', 'admin do primeiro boot; as duas juntas, depois remova'],
      ['LUMI_AUDIT_RETENTION_DAYS', '90', 'retenção da auditoria (LGPD), mínimo 1; com organização, vale o ajuste dela'],
      ['LUMI_TOS_VERSION / LUMI_PRIVACY_VERSION', 'vazio', 'com as duas, o cadastro registra o consentimento'],
    ]],
    ['Banco e limites', [
      ['LUMI_AUTO_MIGRATE', 'false', 'aplica migrações ao subir (o Compose local usa true)'],
      ['LUMI_MIGRATIONS_DIR', 'migrations (imagem: /migrations)', 'onde estão as migrações'],
      ['LUMI_WS_MAX_USER_CONNECTIONS', '32', 'WebSockets por pessoa'],
      ['LUMI_MAX_FILE_MB', '25', 'tamanho máximo de anexo (1–1024)'],
      ['LUMI_FAVICON_CACHE_DIR', '<LUMI_ROOT>/.cache/favicons', 'cache dos ícones de sites, buscados pelo servidor'],
    ]],
    ['Admin', [
      ['LUMI_ADMIN_ADDR', 'vazio = desligado', 'host:porta da API de admin; diferente da pública'],
      ['LUMI_ADMIN_TRUSTED_PROXIES', 'vazio', 'IPs/CIDRs cujo X-Forwarded-For vale, só no admin'],
    ]],
    ['Organizações, SSO e MFA (opcional)', [
      ['LUMI_SECRET_KEY / _FILE', 'vazio', 'base64 de 32 bytes; sela as sementes TOTP e os segredos dos provedores; sem ela o cadastro de TOTP é recusado'],
      ['LUMI_SECRET_KEY_PREVIOUS', 'vazio', 'a chave antiga durante uma rotação (lumi-server secrets rotate)'],
      ['LUMI_MFA_POLICY', 'optional com organização, off sem', 'off, optional, required ou required_for_admins'],
      ['LUMI_AUDIT_PRUNE', 'desligado', 'on apaga, toda noite, a auditoria além da retenção; sem isso nada é apagado'],
      ['LUMI_TRUSTED_PROXIES', 'vazio', 'IPs/CIDRs cujo X-Forwarded-For dá o endereço do cliente para SSO, login por dispositivo e limites de taxa'],
      ['LUMI_SSO_ALLOWED_CIDRS', 'vazio', 'redes privadas que o servidor pode alcançar para um provedor de identidade próprio'],
      ['LUMI_DEVICE_VERIFICATION_URI', 'vazio', 'página que aprova o login do terminal, se não for a padrão'],
      ['LUMI_TOKEN_EXCHANGE', 'off', 'on liga a troca de token para backends confiáveis; precisa de LUMI_PUBLIC_BASE_URL'],
    ]],
    ['Federação, espelhos e publicação', [
      ['LUMI_FEDERATION_OPERATORS', '= LUMI_ADMIN_USERNAME', 'quem pode entrar em livros de outros servidores (CSV)'],
      ['LUMI_FEDERATION_ALLOW_HTTP', 'false', 'só para dev: pares em http'],
      ['LUMI_FEDERATION_ALLOWED_CIDRS', 'vazio', 'só para dev: pares em rede privada'],
      ['LUMI_MIRROR_ERASURE_SLA', '24h', 'prazo para apagamentos chegarem ao espelho'],
      ['LUMI_PUBLISH_ENABLED', 'false', 'serve livros publicados em /p/<slug> e /api/public/…'],
      ['LUMI_PUBLISH_TRUSTED_PROXIES', 'vazio', 'IPs/CIDRs cujo X-Forwarded-For vale no leitor público'],
      ['LUMI_FEDERATION_FILE_MBPS', '32', 'velocidade máxima dos anexos entre servidores, em MiB/s'],
      ['LUMI_FEDERATION_FILE_QUOTA_MB', '10240', 'espaço para anexos por vínculo, em MiB; 0 não aceita nenhum anexo'],
      ['LUMI_FILE_SCAN_CMD', 'vazio', 'caminho absoluto de um executável que examina cada anexo recebido de outro servidor; com um valor inválido, o servidor não sobe'],
    ]],
    ['Webhooks e eventos (opcional)', [
      ['LUMI_WEBHOOKS_ENABLED', 'false', 'liga os webhooks; precisa de LUMI_SECRET_KEY'],
      ['LUMI_WEBHOOK_ALLOW', 'vazio', 'domínios ou redes privadas que podem receber webhooks; sem isso, só endereços públicos'],
      ['LUMI_WEBHOOK_WORKERS', '8', 'entregas ao mesmo tempo (1–64)'],
      ['LUMI_EVENTS_RETENTION', '30d', 'por quanto tempo os eventos ficam guardados (7d–90d)'],
      ['LUMI_EVENTS_CONTENT_COALESCE', '30s', 'junta edições seguidas da mesma nota num evento (10s–5m)'],
    ]],
    ['Observabilidade', [
      ['LUMI_LOG_FORMAT', 'json', 'json ou console'],
      ['LUMI_LOG_LEVEL', 'info', 'debug, info, warn, error'],
      ['LUMI_METRICS_ADDR', 'vazio = desligado', 'listener Prometheus /metrics; deixe no loopback'],
      ['LUMI_METRICS_VAULT_LABELS', 'false', 'rótulo por livro nas métricas'],
    ]],
  ];
</script>

<h1 id="doc-title" tabindex="-1">Variáveis de ambiente</h1>
<p class="lede">Lidas por <code>lumi-server</code> ao subir (também de um <code>.env</code> no diretório). Os padrões abaixo são os do código; o Compose local troca alguns.</p>

<div class="callout"><span class="t">Com o Docker Compose</span>O contêiner recebe só as variáveis listadas em <code>environment:</code> do serviço <code>server</code>. Pôr outra no <code>.env</code> não basta: acrescente-a também nessa lista. O <code>docker-compose.yml</code> do monorepo não traz, por exemplo, a <code>LUMI_SECRET_KEY</code>: <code>LUMI_SECRET_KEY: $&#123;LUMI_SECRET_KEY:-&#125;</code>.</div>

{#each groups as [title, rows] (title)}
  <h2>{title}</h2>
  <div class="tablewrap"><table>
    <thead><tr><th>Variável</th><th>Padrão</th><th>O que faz</th></tr></thead>
    <tbody>
      {#each rows as [k, d, w] (k)}
        <tr><td><code>{k}</code></td><td class="wrap">{d}</td><td class="wrap">{w}</td></tr>
      {/each}
    </tbody>
  </table></div>
{/each}

<h2>Do Compose e do build</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Variável</th><th>Padrão</th><th>O que faz</th></tr></thead>
  <tbody>
    <tr><td><code>POSTGRES_USER / _PASSWORD / _DB</code></td><td>lumi</td><td class="wrap">credenciais do Postgres embutido</td></tr>
    <tr><td><code>WEB_PORT</code></td><td>3000</td><td class="wrap">porta da web no host</td></tr>
    <tr><td><code>VAULTS_PATH</code></td><td>./vaults</td><td class="wrap">pasta do host montada em /vaults</td></tr>
    <tr><td><code>LUMI_SERVER_URL</code></td><td class="wrap">http://localhost:8080</td><td class="wrap">vira <code>VITE_LUMI_SERVER_URL</code> no build da web; com https, o WebSocket vira wss</td></tr>
    <tr><td><code>LUMI_SERVER_LOCKED</code></td><td>false</td><td class="wrap">vira <code>VITE_LUMI_SERVER_LOCKED</code>: <a href="/docs/servidor">fixa esse servidor</a> na web</td></tr>
  </tbody>
</table></div>

<h3>Painel de admin</h3>
<p><code>LUMI_ADMIN_API_URL</code> (obrigatória), o build arg <code>LUMI_ADMIN_ORIGIN</code>, e <code>HOST</code>/<code>PORT</code> (0.0.0.0:3000). Atrás de proxy: <code>ADDRESS_HEADER=x-forwarded-for</code> e <code>XFF_DEPTH=1</code>.</p>
