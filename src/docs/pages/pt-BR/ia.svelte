<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import AiFlow from '../../../diagrams/AiFlow.svelte';
</script>

<h1 id="doc-title" tabindex="-1">IA que pede antes</h1>
<p class="lede">O lumi funciona inteiro sem IA. Quando você liga, um agente entra como mais uma presença, com credencial própria, limites calculados pelo servidor e uma pessoa no meio de tudo que é destrutivo.</p>

<Figure caption="O que um agente pode é a interseção de três coisas, menos um piso fixo. O que é arriscado espera uma pessoa.">
  <AiFlow />
</Figure>

<h2>Onde a IA roda</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Runtime</th><th>O que é</th><th>Estado</th></tr></thead>
  <tbody>
    <tr><td>R1 · <code>lumi mcp</code></td><td class="wrap">o seu Claude Code fala com o lumi por MCP (stdio) e pela CLI. O lumi nunca toca em chave de modelo.</td><td>pronto</td></tr>
    <tr><td>R2 · Mac</td><td class="wrap">no app: Apple Intelligence no aparelho, sua chave da Anthropic ou Ollama local. Desligado por padrão.</td><td>pronto</td></tr>
    <tr><td>R3 · terminal</td><td class="wrap"><code>lumi ai</code> com sua chave ou Ollama.</td><td>pronto</td></tr>
    <tr><td>R4 · servidor</td><td class="wrap">um agente no servidor, opcional, com chave do admin.</td><td><span class="pill soon">ainda não</span></td></tr>
  </tbody>
</table></div>

<h2>Tokens de agente</h2>
<ul>
  <li><code>lpk_</code> + 43 caracteres, mostrado uma vez; o servidor guarda só o hash. Criado só a partir de uma sessão sua, em Ajustes → IA e agentes.</li>
  <li>Cada token tem runtime, provedor, livros (ou todos) e escopo: <code>read ⊂ write ⊂ destructive</code>. Vale 90 dias por padrão (no máximo 365); até 20 ativos.</li>
  <li>Toda chamada leva <code>Authorization: Bearer lpk_…</code> e <code>Lumi-Agent-Run</code>, um id de execução que o harness cria, nunca o modelo.</li>
  <li>Tokens de agente não abrem WebSocket, feed, federação nem admin.</li>
</ul>

<h2>Política por livro e consentimento</h2>
<ul>
  <li><code>ai_policy</code>: <code>off</code>, <code>read</code> ou <code>allowed</code>. Sem configurar, um livro pessoal é <code>allowed</code> e um livro compartilhado ou federado é <code>off</code>.</li>
  <li>Antes de mandar texto para um provedor, o lumi pergunta: “Usar IA neste livro?” — <em>Sempre neste livro</em>, <em>Só desta vez</em> (1 h) ou <em>Não</em>. As respostas ficam num registro que você pode exportar e apagar.</li>
  <li>Piso fixo, nunca liberado para agentes: membros, papéis, convites, <code>vault.manage</code>, apagar o livro, federar, exportar, auditoria, admin, tokens, política e aprovações.</li>
</ul>

<h2>Confirmação humana</h2>
<ol>
  <li>Uma escrita destrutiva, ou de uma execução <strong>contaminada</strong> (que leu um livro compartilhado ou conteúdo externo), recebe <code>409 needs_confirmation</code>. O pedido vale 120 s.</li>
  <li>Seus apps mostram “Aprovar” / “Recusar”. Aprovar é só com clique: <kbd>Enter</kbd> nunca aprova, e no Mac o botão só arma depois de 0,8 s. No terminal, <code>lumi ai approve</code> exige um terminal de verdade.</li>
  <li>O agente reenvia o mesmo pedido com o <code>confirm_token</code> de uso único.</li>
</ol>
<p>Toda escrita de agente é um changeset com origem <code>ai:&lt;runtime&gt;</code> e um “Desfazer alteração da IA”; a atividade aparece em <kbd>g</kbd> <kbd>s</kbd>. Limite: 60 escritas por minuto por token.</p>

<h2>No editor (Mac)</h2>
<p><kbd>g</kbd> <kbd>a</kbd> + movimento (por exemplo <code>gaiw</code>) resume, reescreve, traduz, continua, explica ou corrige o trecho, mostrando a proposta como um diff que você aceita inteiro, por trecho, ou recusa. <kbd>g</kbd> <kbd>A</kbd> ou <kbd>Space</kbd> <kbd>a</kbd> <kbd>a</kbd> abre a conversa. Livros selados, quando existirem, só aceitarão IA no aparelho.</p>
