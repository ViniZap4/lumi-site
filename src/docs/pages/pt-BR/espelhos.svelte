<h1 id="doc-title" tabindex="-1">Federação e publicação</h1>
<p class="lede">Servidores lumi se federam. Além da réplica nos dois sentidos, um livro pode ter um <strong>espelho</strong>: uma cópia somente leitura noutro servidor, que recebe tudo de casa e nunca devolve nada. Um espelho pode <strong>publicar</strong> o livro para leitura anônima.</p>

<h2>Federação</h2>
<ul>
  <li>Cada servidor tem um par de chaves Ed25519. Um link de federação liga o mesmo livro (mesmo UUID) em dois servidores: um é a <em>casa</em>, o outro segue.</li>
  <li>A casa cria um convite de uso único (7 dias por padrão, no máximo 30); do outro lado, só um operador (<code>LUMI_FEDERATION_OPERATORS</code>) aceita.</li>
  <li>A casa aplica um teto de permissões por link a tudo que o outro servidor manda. Frames recusados são descartados e auditados.</li>
  <li>Só a casa semeia o texto; quem segue adota o <code>crdt_epoch</code> da casa.</li>
  <li><strong>Anexos</strong> citados pelas notas viajam junto, na réplica e no espelho, com conferência na chegada e retomada se a rede cair. Os dois servidores precisam desta versão. Dá para desligar em cada vínculo. Um arquivo anexado do lado de quem segue ainda não volta para a casa.</li>
</ul>

<h3>Servidores confiáveis</h3>
<ul>
  <li>Dois admins podem declarar que seus servidores confiam um no outro. Cada lado confere a impressão digital da chave do outro por fora do lumi, como numa ligação.</li>
  <li>A partir daí, grupos e pastas restritas valem entre os dois. Notas restritas só vão para servidores que entendem e respeitam as regras de pasta.</li>
  <li>A troca de chave é assinada, e revogar a confiança corta o acesso. No painel: Servidor → Servidores confiáveis.</li>
</ul>

<h2>Espelhos (somente leitura)</h2>
<ul>
  <li>O fluxo é só de ida, casa → espelho. Se o espelho tentar mandar conteúdo, a casa fecha o link.</li>
  <li>No espelho, todo papel vira no máximo ler e exportar: qualquer escrita recebe <code>403 mirror_read_only</code>. O livro mostra “Espelho de &lt;casa&gt; · somente leitura”.</li>
  <li>A leitura é ao vivo, por um ticket de leitura. Se uma nota diverge, o espelho a reconstrói; uma passada diária regrava arquivos que mudaram no disco.</li>
  <li>Apagamentos têm prazo para chegar ao espelho (<code>LUMI_MIRROR_ERASURE_SLA</code>, padrão 24 h).</li>
  <li>Promover um espelho a casa independente é só pela CLI: <code>lumi-server mirror promote &lt;livro&gt; --confirm</code>.</li>
</ul>

<h2>Publicar</h2>
<ol>
  <li>O dono, na casa, permite publicar ao convidar o espelho e escolhe o escopo: só as notas marcadas (<code>publish: true</code>, o padrão; “Publicar” em cada nota), uma pasta, ou tudo.</li>
  <li>A casa filtra tudo que está fora do escopo: essas notas nunca chegam ao espelho.</li>
  <li>O operador do espelho liga <code>LUMI_PUBLISH_ENABLED=true</code> e roda <code>lumi-server publish enable &lt;livro&gt; --slug s</code>.</li>
  <li>O livro aparece em <code>/p/&lt;slug&gt;</code>: anônimo, sem cookies, sem referer, com limite de 60 pedidos por minuto por IP.</li>
</ol>
<p>Por padrão vai <code>X-Robots-Tag: noindex, nofollow</code>. Para aparecer em buscadores, o dono <em>e</em> o operador (<code>--robots index</code>) precisam permitir.</p>

<h2>Livros selados</h2>
<div class="callout soon"><span class="t">Design proposto, ainda não implementado</span>Livros com criptografia de ponta a ponta estão desenhados na spec (<code>docs/SPEC-ESPELHO-SELADO.md</code>, parte B), com algumas decisões do dono já tomadas: chave de recuperação obrigatória, caminhos e títulos também cifrados, selar é opcional por livro. Nenhuma fase foi implementada ainda.</div>
