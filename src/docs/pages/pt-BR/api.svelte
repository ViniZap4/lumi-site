<h1 id="doc-title" tabindex="-1">API</h1>
<p class="lede">Um resumo para orientar. A superfície completa está no <a href="https://github.com/ViniZap4/lumi/blob/main/SPEC.md">SPEC.md</a> e o protocolo normativo dos clientes no <a href="https://github.com/ViniZap4/lumi/blob/main/docs/CRDT-CLIENT-PROTOCOL.md">CRDT-CLIENT-PROTOCOL.md</a>.</p>

<h2>Autenticação</h2>
<ul>
  <li><code>POST /api/auth/login</code> devolve um token de sessão. REST manda <code>X-Lumi-Token</code> ou <code>Authorization: Bearer</code>.</li>
  <li>O <a href="/docs/admin">painel</a> decide se o cadastro é aberto ou só por convite: <code>GET /api/invites/:token</code> e <code>POST /api/invites/:token/accept</code>.</li>
  <li>10 senhas erradas bloqueiam a conta; só quem acerta a senha durante o bloqueio recebe <code>423 account_locked</code> com <code>Retry-After</code>.</li>
  <li>Links de aparelho: <code>POST /api/auth/device-links</code> e <code>/redeem</code> (PKCE). <code>POST /api/auth/logout &#123;"scope":"device"&#125;</code> sai do aparelho inteiro.</li>
  <li>Troca de token para um backend confiável: <code>POST /api/auth/exchange</code> (RFC 8693), desligada por padrão. A sessão é curta, não se renova e não cria tokens nem alcança o admin.</li>
</ul>

<h2>Livros e notas</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Rota</th><th>Para quê</th></tr></thead>
  <tbody>
    <tr><td><code>GET /api/vaults</code></td><td class="wrap">livros da conta</td></tr>
    <tr><td><code>GET /api/vaults/:vault/notes</code></td><td class="wrap">notas do livro</td></tr>
    <tr><td><code>GET …/notes/:id/snapshot</code></td><td class="wrap">texto, estado e epoch (base do diff)</td></tr>
    <tr><td><code>POST …/notes/:id/diff</code></td><td class="wrap">fusão de três vias com <code>base_state</code></td></tr>
    <tr><td><code>GET …/notes/:id/state-vector</code></td><td class="wrap">sonda barata de confirmação e linhagem</td></tr>
    <tr><td><code>POST …/notes/:id/ws-ticket</code></td><td class="wrap">ticket de WebSocket, <code>&#123;"mode":"edit"|"read"&#125;</code>, 30 s</td></tr>
    <tr><td><code>GET …/changes?after=N</code></td><td class="wrap">o que mudou desde o seq N; <code>410 resync_required</code></td></tr>
    <tr><td><code>PUT/GET/DELETE …/files/*path</code></td><td class="wrap">anexos (até <code>LUMI_MAX_FILE_MB</code>)</td></tr>
    <tr><td><code>POST …/ops</code></td><td class="wrap">executor de <a href="/docs/operacoes">operações</a></td></tr>
    <tr><td><code>POST /api/changesets/:id/revert</code></td><td class="wrap">desfazer um changeset</td></tr>
  </tbody>
</table></div>

<h2>Tempo real</h2>
<ul>
  <li><strong>WebSocket</strong> <code>…/notes/:id/sync?ticket=…</code>: y-protocols v1 binário, frames de até 1 MiB, ping a cada 15 s. <code>?token=</code> está obsoleto. Um <code>Origin</code> presente precisa estar em <code>LUMI_ALLOWED_ORIGINS</code>; sem Origin (apps nativos), vale o ticket.</li>
  <li><strong>SSE</strong> <code>GET /api/events</code>, por conta, só com cabeçalho: <code>hello</code>, <code>vault.head</code>, <code>vault.access</code>, <code>vault.updated</code>, <code>vault.revoked</code>, <code>session.ended</code>, <code>reconnect</code>, <code>ai.changeset</code>, <code>ai.confirm</code>; ping a cada 25 s.</li>
</ul>

<h2>Outros</h2>
<ul>
  <li>Calendário: <code>/api/calendars</code> e o feed público <code>/api/calendars/&lt;lpc_…&gt;.ics</code> (<a href="/docs/datas">Datas</a>).</li>
  <li>Agentes: <code>/api/agent-tokens</code>, <code>/api/ai/confirmations/:id/approve|deny</code> (<a href="/docs/ia">IA</a>).</li>
  <li>Eventos de um livro para outros sistemas: <a href="/docs/webhooks">webhooks</a> e <code>GET /api/vaults/:vault/events?after=N</code>.</li>
  <li>Ícones de sites: <code>GET /api/favicons/:host</code>, autenticado, com proteção contra SSRF e cache em disco.</li>
  <li>Publicação: <code>GET /api/public/books/:slug</code> e <code>…/notes/:id</code>, anônimos.</li>
  <li>Saúde: <code>/healthz</code>, <code>/readyz</code>. Admin: <code>/admin/v1</code> num listener separado (<a href="/docs/admin">Admin</a>).</li>
  <li>Vai escrever um cliente ou ligar um backend? O guia é <a href="https://github.com/ViniZap4/lumi/blob/main/docs/INTEGRATION.md" rel="noopener"><code>docs/INTEGRATION.md</code></a>.</li>
</ul>
