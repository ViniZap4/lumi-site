<script lang="ts">
  import { release, releaseDate, assetWhat } from '../../../lib/release.ts';
</script>

<h1 id="doc-title" tabindex="-1">Instalar os apps</h1>
<p class="lede">O lumi tem três clientes: o app do Mac, o terminal (TUI) e a web. Todos abrem livros locais; para escrever junto com alguém, você entra numa conta de um <a href="/docs/servidor">servidor lumi</a>.</p>

<p>Os apps estão em <strong>português e inglês</strong>: o idioma segue o do sistema, e dá para escolher em Ajustes → Idioma.</p>

<div class="callout"><span class="t">Versão atual: {release.tag}</span>Publicada em {releaseDate('pt-BR')}. Os arquivos ficam na <a href={release.page}>página da versão no GitHub</a>, junto do <code>SHA256SUMS.txt</code>.</div>

<h2>Mac</h2>
<ol>
  <li>Baixe <a href={release.url(release.assets[0].file)}><code>{release.assets[0].file}</code></a> (universal: Apple Silicon e Intel, macOS 14 ou mais novo).</li>
  <li>Arraste o Lumi para Aplicativos.</li>
  <li>O app é assinado ad hoc e <strong>não é notarizado</strong>. Na primeira vez, clique com o botão direito e escolha Abrir, ou rode:</li>
</ol>
<pre>xattr -dr com.apple.quarantine /Applications/Lumi.app</pre>
<p>O app do Mac e o terminal compartilham as contas do aparelho (<code>~/.config/lumi/accounts.yaml</code>, sem segredos). Cada um guarda a própria sessão: o app no Chaves, o terminal em <code>tokens.yaml</code>. Quando um entra, o outro pode pedir um link de aparelho, e o app <strong>sempre pergunta</strong> antes de aprovar. Detalhes em <a href="/docs/livros">Livros e contas</a>.</p>

<h2>Terminal</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Sistema</th><th>Arquivo</th></tr></thead>
  <tbody>
    {#each release.assets.slice(1) as a (a.file)}
      <tr><td>{a.os.replace('Terminal · ', '')} {assetWhat(a, 'pt-BR')}</td><td class="wrap"><a href={release.url(a.file)}><code>{a.file}</code></a></td></tr>
    {/each}
  </tbody>
</table></div>
<p>Extraia, coloque <code>lumi</code> no seu <code>PATH</code> e entre:</p>
<pre>lumi login https://seu-servidor.example   <span class="c"># entra numa conta (servidor + usuário)</span>
lumi                                    <span class="c"># início: livros, recentes, hoje</span>
lumi accounts                           <span class="c"># contas do aparelho</span>
lumi vault clone https://seu-servidor.example/equipe
lumi open equipe/reuniões/pauta         <span class="c"># abre no app do Mac, ou na web</span></pre>
<p>A edição acontece no seu <code>$EDITOR</code>. Ao salvar, o lumi envia um diff de três vias contra a versão de onde você partiu, então nada do que outra pessoa escreveu ao mesmo tempo se perde. Imagens no terminal usam <code>timg</code>, <code>chafa</code> ou <code>viu</code> se estiverem instalados.</p>

<h2>Web</h2>
<p>O cliente web vem com o servidor: quem hospeda abre a porta da web (por padrão <code>http://localhost:3000</code> no Compose local). Não há uma instância pública do lumi; a web sempre aponta para um servidor que alguém hospeda.</p>
<ul>
  <li>Depois da primeira visita, o service worker guarda o app e as notas abertas ficam em réplicas no IndexedDB: dá para abrir e editar offline.</li>
  <li>Livros publicados têm um leitor anônimo em <code>/p/&lt;slug&gt;</code>, sem conta e sem cookies.</li>
</ul>

<h2>Primeira vez</h2>
<ol>
  <li>Web e Mac perguntam <em>“Como você gosta de escrever?”</em>: <strong>Vim</strong> (padrão), <strong>Teclado padrão</strong> ou <strong>Me ensine</strong>. Dá para mudar em Ajustes → Teclado. O terminal é só vim.</li>
  <li>Crie um livro local (uma pasta) ou entre num servidor com um link de convite.</li>
  <li>Aperte <kbd>-</kbd> para abrir o explorador e <kbd>Space</kbd> <kbd>Space</kbd> para os comandos. <kbd>?</kbd> mostra todas as teclas.</li>
</ol>
