<h1 id="doc-title" tabindex="-1">Webhooks</h1>
<p class="lede">Um webhook avisa outro sistema quando algo muda num livro. Só ids saem do lumi: nunca caminho, título ou texto. Quem recebe usa a <a href="/docs/api">API</a>, com a própria credencial, para ler o resto.</p>

<h2>Ligar</h2>
<ol>
  <li>Quem hospeda define <code>LUMI_WEBHOOKS_ENABLED=true</code> e uma <code>LUMI_SECRET_KEY</code>. Vem desligado. No Compose, <a href="/docs/configuracao">inclua as duas no serviço <code>server</code></a>.</li>
  <li>Na web, um admin do livro abre Configurações do livro → <strong>Integrações</strong> e aperta <kbd>a</kbd>.</li>
  <li>Informe um endereço https e os eventos. O lumi manda um teste, e o destino precisa responder com o desafio recebido.</li>
  <li>Guarde o segredo (<code>whsec_…</code>): ele aparece uma vez.</li>
</ol>
<p>Cada livro aceita até 10 webhooks. Endereços em rede privada só passam se o operador os listar em <code>LUMI_WEBHOOK_ALLOW</code>.</p>

<h2>O que chega</h2>
<pre>&#123;"id": "evt_…", "type": "issue.changed", "version": 1,
 "book": "…", "sub_seq": 1842, "occurred_at": "2026-12-17T21:04:05Z",
 "actor": "…", "origin": "user",
 "data": &#123;"note_id": "lan-12", "kind": "issue", "key": "LAN-12", "fields": ["status"]&#125;&#125;</pre>
<ul>
  <li>Eventos: <code>note.created</code>, <code>note.updated</code>, <code>note.moved</code>, <code>note.deleted</code>, <code>issue.changed</code>, <code>comment.added</code>, <code>file.put</code>, <code>changeset.applied</code> e outros. Ignore tipos e campos que você não conhece.</li>
  <li>Pastas restritas nunca entram, nem como id.</li>
  <li>Tokens de agente não criam webhooks.</li>
</ul>

<h2>Conferir a assinatura</h2>
<p>A assinatura segue o padrão Standard Webhooks: os cabeçalhos <code>webhook-id</code>, <code>webhook-timestamp</code> e <code>webhook-signature</code>, com HMAC-SHA256. Recuse horários com mais de 5 minutos de diferença e descarte um <code>webhook-id</code> repetido. Ao trocar o segredo, os dois valem por um tempo (24 h, se você não mudar).</p>

<h2>Falhas</h2>
<ul>
  <li>A entrega acontece pelo menos uma vez: espere repetições.</li>
  <li>Se o destino falha, o lumi tenta de novo com intervalos crescentes por até 3 dias. Depois a entrega fica guardada por 14 dias, e você pode mandar de novo.</li>
  <li>Um destino que falha por 5 dias é desligado. Responder <code>410</code> encerra o webhook.</li>
</ul>

<h2>Prefere buscar?</h2>
<p><code>GET /api/vaults/:vault/events?after=N</code> devolve os mesmos eventos em ordem. Ligue o registro do livro na mesma tela de Integrações. Os eventos ficam por 30 dias, se o operador não mudar. O guia completo é <a href="https://github.com/ViniZap4/lumi/blob/main/docs/INTEGRATION.md" rel="noopener"><code>docs/INTEGRATION.md</code></a>.</p>
