<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Explorador e painéis</h1>
<p class="lede">Não há barra lateral nem tela de arquivos. A navegação é <strong>só</strong> o explorador flutuante: colunas no estilo yazi (pasta acima, pasta atual, prévia) num painel que aparece sobre a nota e some quando você abre algo.</p>

<h2>Abrir</h2>
<p><kbd>-</kbd>, <kbd>Space</kbd> <kbd>e</kbd>, <code>:explore</code>, o botão no canto ou a paleta. Em telas estreitas ele vira uma folha de altura total; no terminal, uma caixa com borda.</p>
<p>Ao abrir um livro, o lumi segue o ajuste “Ao abrir um livro” (por aparelho): explorador na raiz (padrão), na pasta da última nota, ou a última nota no mesmo estado, com as divisões, o modo de cada painel e a rolagem.</p>

<h2>Teclas do explorador</h2>
<KeyTable rows={[
  ['j / k', 'descer / subir (aceita contagem: 5j)'],
  ['g g / G', 'início / fim'],
  ['l / Enter', 'abrir a pasta ou a nota'],
  ['h / -', 'pasta acima'],
  ['H / L', 'pasta anterior / seguinte'],
  ['~', 'raiz do livro', 'também g h e z h'],
  ['Ctrl-v / Ctrl-s', 'abrir numa divisão vertical / horizontal'],
  ['/', 'filtrar; n / N próximo e anterior'],
  ['a', 'nova nota', 'pasta/nome cria pastas; nome.canvas cria um canvas'],
  ['r', 'renomear ou mover', 'atualiza os links que apontam para a nota, num único changeset'],
  ['d', 'apagar, com confirmação na própria linha'],
  ['y / p', 'duplicar / colar arquivos (como no yazi)'],
  ['.', 'mostrar ocultos'],
  ['q / Esc', 'voltar / fechar'],
]} />

<h2>Divisões</h2>
<KeyTable rows={[
  ['Ctrl-w v / Ctrl-w s', 'dividir na vertical / horizontal', ':vsplit [nota] e :split [nota]'],
  ['Ctrl-h Ctrl-j Ctrl-k Ctrl-l', 'ir ao painel na direção'],
  ['Ctrl-w w / Ctrl-w p', 'próximo painel / painel anterior'],
  ['Ctrl-w q', 'fechar o painel'],
  ['Ctrl-w o', 'só este painel'],
  ['Ctrl-w =', 'igualar tamanhos'],
  ['Ctrl-w z', 'zoom do painel; volta ao layout exato'],
]} />
<p>O layout é lembrado por livro e por aparelho. Com o mouse: arraste uma linha do explorador até a borda de um painel para dividir ali.</p>

<h3>Painéis de outros livros</h3>
<p>Do Início (Hoje, Recentes) ou do calendário com “Todos os livros”, <kbd>o</kbd>, <kbd>Ctrl-v</kbd> ou ⌘/Ctrl-clique abrem a nota de outro livro numa divisão, sem trocar o livro aberto. O painel mostra o livro no título, e tudo nele (sessão, links, tarefas, somente leitura) usa o livro do painel. Não existe no terminal, que não tem painéis.</p>

<h2>Links e prévia</h2>
<KeyTable rows={[
  ['g f / Enter', 'seguir o link aqui'],
  ['Ctrl-w f', 'abrir numa divisão vertical', '⌘/Ctrl-clique faz o mesmo'],
  ['Ctrl-w F', 'abrir numa divisão horizontal'],
  ['K', 'cartão de prévia do link', 'também aparece após 350 ms com o mouse sobre o link'],
]} />
<p>O cartão mostra a nota renderizada (as primeiras ~40 linhas, com rolagem), a pasta e quando mudou. Links para um título ou bloco mostram só aquele trecho. Links externos mostram a URL, sem buscar nada no site.</p>

<h2>Início</h2>
<p>Abrir o lumi leva ao <strong>Início</strong>: Hoje, Recentes, Livros e Ações (<kbd>Tab</kbd> passa de uma seção a outra). <kbd>Space</kbd> <kbd>g</kbd> <kbd>h</kbd> ou <code>:inicio</code> voltam a ele.</p>

<h2>Links profundos</h2>
<ul>
  <li>Web: <code>/#/b/&lt;livro&gt;/n/&lt;nota&gt;</code>.</li>
  <li>Mac: <code>lumi://open?…</code>, validado à risca; nunca adiciona contas ou servidores sozinho.</li>
  <li>Terminal: <code>lumi open [livro[/nota]]</code> abre o app do Mac, ou a web nos outros sistemas (<code>--web</code> força a web).</li>
</ul>
