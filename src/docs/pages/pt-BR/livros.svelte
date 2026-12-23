<script lang="ts">
  import Figure from '../../../diagrams/Figure.svelte';
  import BooksModel from '../../../diagrams/BooksModel.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Livros e contas</h1>
<p class="lede">Um <strong>livro</strong> é uma pasta portátil de notas. No código e na API ele se chama <code>vault</code>; na interface, livro. Um livro é <strong>local</strong> (só no seu aparelho) ou <strong>ligado</strong> a uma conta num servidor.</p>

<Figure caption="Contas são servidor + usuário; cada livro ligado aponta para exatamente uma conta.">
  <BooksModel />
</Figure>

<h2>Contas</h2>
<ul>
  <li>Uma conta é o par <code>(server_url, username)</code>. Você pode ter várias, inclusive duas no mesmo servidor. Não existe identidade central.</li>
  <li>A URL é normalizada: minúsculas, sem porta padrão, sem barra no fim. <code>http</code> só para localhost, IPs privados e <code>*.local</code>.</li>
  <li>No Mac, app e terminal leem as mesmas contas em <code>~/.config/lumi/accounts.yaml</code>, que não guarda segredos. As sessões ficam no Chaves (app) e em <code>tokens.yaml</code> com permissão 0600 (terminal).</li>
</ul>

<h3>Trocar de conta</h3>
<ul>
  <li><strong>Web:</strong> <kbd>Space</kbd> <kbd>u</kbd>, ou o nome da conta na barra do topo. A lista vem agrupada por servidor, com o cursor na conta que você usava antes: <kbd>Enter</kbd> troca, e <kbd>x</kbd> pergunta antes de sair da conta.</li>
  <li><strong>Terminal:</strong> <kbd>g</kbd> <kbd>a</kbd> abre contas e servidores.</li>
  <li>Trocar não encerra a outra sessão. O Início continua mostrando os livros de todas as contas.</li>
  <li>Se quem hospeda <a href="/docs/servidor">fixou o endereço do servidor</a>, a web não pede nenhum endereço e só aceita contas daquele servidor.</li>
</ul>

<h3>Link de aparelho (app ⇄ terminal)</h3>
<ol>
  <li>Quem pede gera um segredo só em memória e deixa um pedido em <code>~/.config/lumi/link/</code>.</li>
  <li>Quem tem a sessão vê o pedido. O app <strong>sempre pergunta</strong>: “O lumi no Terminal quer entrar como alice em …”.</li>
  <li>Aprovado, sai um código de uso único que vale 120 s; quem pediu troca o código pela própria sessão, revogável à parte.</li>
</ol>
<p>Sair tem três níveis: “Sair deste app”, “Sair neste Mac” (encerra as sessões do aparelho) e “Remover conta”.</p>

<h2>Livros</h2>
<p>A lista de livros do aparelho fica em <code>~/.config/lumi/books.yaml</code>, escrita byte a byte igual pelo app e pelo terminal. A web guarda o mesmo modelo no IndexedDB, só com livros ligados.</p>
<ul>
  <li><strong>Local</strong>: uma pasta. Sempre “Não ligado”.</li>
  <li><strong>Ligado</strong>: aponta para um servidor, uma conta e um <code>vault_id</code>. Um mesmo livro federado em dois servidores aparece uma vez, ligado ao servidor de origem.</li>
  <li>Renomear um livro ligado renomeia para todo mundo (precisa da permissão <code>vault.manage</code>).</li>
  <li><kbd>g</kbd> <kbd>b</kbd> abre o nível de livros (contas → livros); <kbd>[</kbd> e <kbd>]</kbd> passam de um livro ao outro; <kbd>g</kbd> <kbd>1</kbd>…<kbd>9</kbd> vão direto.</li>
</ul>

<h3>Enviar uma pasta para um servidor</h3>
<pre>lumi books link ~/notas --server https://seu-servidor.example --create --dry-run
lumi books link ~/notas --server https://seu-servidor.example --create
lumi books link ~/notas --server https://seu-servidor.example --into equipe</pre>
<p><code>--create</code> cria um livro no servidor; <code>--into</code> junta a pasta a um que já existe. O terminal mostra o que sai do aparelho e pergunta cada conflito antes de enviar. Se parar no meio, <code>--resume</code> continua.</p>

<h3>Configurações do livro</h3>
<p>Na web, <kbd>Space</kbd> <kbd>b</kbd> abre as configurações do livro; aparelho, contas e livros ficam na mesma tela, com uma busca.</p>

<h2>Status de sincronização</h2>
<p>Cada livro mostra um único sinal. Quando está tudo bem, não há texto nenhum.</p>
<div class="tablewrap"><table>
  <thead><tr><th>Status</th><th>Quando</th><th>Sinal</th></tr></thead>
  <tbody>
    <tr><td>Não ligado</td><td class="wrap">livro local</td><td class="wrap">ícone de pasta</td></tr>
    <tr><td>Precisa entrar</td><td class="wrap">sem sessão, 401 ou sessão encerrada</td><td class="wrap">ponto âmbar + “entrar”</td></tr>
    <tr><td>Erro</td><td class="wrap">três falhas seguidas que não são de rede</td><td class="wrap">ponto vermelho + “erro”</td></tr>
    <tr><td>Offline</td><td class="wrap">sem rede ou feed desconectado</td><td class="wrap">ponto vazado + “offline · pendente N”</td></tr>
    <tr><td>Sincronizando</td><td class="wrap">alcançando o servidor ou com edições a confirmar</td><td class="wrap">ponto que respira enquanto há bytes em trânsito (no máximo 10 s)</td></tr>
    <tr><td>Somente leitura</td><td class="wrap">em dia, sem permissão de editar</td><td class="wrap">cadeado</td></tr>
    <tr><td>Atualizado</td><td class="wrap">em dia, nada pendente</td><td class="wrap">ponto calmo, sem texto</td></tr>
  </tbody>
</table></div>
<p>Uma mudança de outra pessoa faz o sinal soar um anel; quando sua réplica local é salva, ele “expira” uma vez. Mais de um pulso em 4 s vira um só. <kbd>g</kbd> <kbd>s</kbd> abre os detalhes: servidor, conta, papel, últimos erros e a atividade de agentes.</p>

<h2>Como os clientes ficam em dia</h2>
<ul>
  <li>Cada conta abre um feed SSE, <code>GET /api/events</code>, com eventos como <code>vault.head</code>, <code>vault.revoked</code> e <code>session.ended</code>, e um ping a cada 25 s.</li>
  <li>Quando o <code>seq</code> de um livro avança, o cliente pede <code>GET /api/vaults/:id/changes?after=N</code>. Uma resposta <code>410 resync_required</code> manda refazer a lista inteira.</li>
  <li>Ao conectar, o cliente sempre reconcilia a partir do evento <code>hello</code>: ninguém depende de nunca perder um evento.</li>
</ul>
