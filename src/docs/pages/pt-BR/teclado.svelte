<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
  import Figure from '../../../diagrams/Figure.svelte';
  import KeymapMap from '../../../diagrams/KeymapMap.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Teclado</h1>
<p class="lede">Web, Mac e terminal usam <strong>um</strong> mapa de teclas. Ele mora na spec (<code>spec/vectors/keymap/bindings.json</code>) e gera a ajuda, a legenda e a coluna de teclas da paleta. Mudar uma tecla num cliente é mudar nos três.</p>

<Figure caption="Um arquivo, três clientes. O painel de Space aparece só se você hesitar.">
  <KeymapMap />
</Figure>

<h2>O líder: Space</h2>
<ul>
  <li><kbd>Space</kbd> é o líder em todo lugar, inclusive no modo normal do editor (um <code>let mapleader</code> no seu <code>.vimrc</code> ainda vence).</li>
  <li><kbd>Space</kbd> <kbd>Space</kbd> abre a paleta. Na web e no Mac, <kbd>⌘K</kbd> também.</li>
  <li><kbd>Space</kbd> <kbd>;</kbd> abre a linha de comando do lumi. <kbd>:</kbd> é só do vim; dentro do editor ele mantém <code>:explore</code>, <code>:zen</code>, <code>:vsplit</code>, <code>:settings</code>.</li>
  <li>Depois de um prefixo (<kbd>Space</kbd>, <kbd>g</kbd>, <kbd>z</kbd>, <kbd>Ctrl-w</kbd>, <kbd>[</kbd>, <kbd>]</kbd>…), se a próxima tecla não vem em <strong>400 ms</strong>, aparece um painel com até 4 grupos de 8 itens, todos clicáveis. Quem digita rápido nunca vê. <kbd>Esc</kbd> fecha e descarta o prefixo.</li>
  <li>Contagens funcionam também em quadros e canvas: <kbd>5</kbd><kbd>j</kbd>, <kbd>2</kbd><kbd>L</kbd>.</li>
</ul>

<h2>Dicas: f</h2>
<p><kbd>f</kbd> (e <kbd>F</kbd>) rotulam tudo que é clicável na tela; digite o rótulo para clicar. Funciona no explorador, na leitura, na prévia, em quadros, canvas, Início, calendário e projetos. No terminal, por enquanto, no Início, no calendário e na visão de projeto.</p>

<h2>Global</h2>
<KeyTable rows={[
  ['Space Space', 'paleta de comandos', '⌘K na web e no Mac'],
  ['Space ;', 'linha de comando do lumi'],
  ['?', 'ajuda; Space ? busca no mapa (:keys)'],
  [',', 'ajustes'],
  ['- / Space e', 'explorador'],
  ['g b', 'livros'],
  ['[ / ]', 'livro anterior / próximo'],
  ['g 1 … g 9', 'ir ao livro n', '⌃⌘1… na web e no Mac'],
  ['g s', 'sincronização e atividade'],
  ['Space g h', 'Início'],
  ['Space u', 'trocar de conta', 'só na web'],
  ['Space b', 'configurações do livro', 'só na web'],
  ['Space z', 'modo zen'],
  ['Space f f / f g / f b / f t', 'achar nota / texto / livro / tag'],
  ['Space n n / n c / n k', 'nota / canvas / quadro novos'],
  ['Space n d / n t', 'nota de hoje / a partir de modelo'],
  ['Space d a / d c', 'agenda / calendário'],
  ['Space P …', 'projetos (veja Projetos)'],
  ['Space a …', 'IA', 'escondido com a IA desligada'],
]} />

<h2>Editor</h2>
<p>O editor é vim (CodeMirror na web, um motor nativo no Mac com registros, macros, repetição com <kbd>.</kbd>, objetos de texto e um subconjunto seguro do <code>.vimrc</code>). O terminal também tem um editor vim próprio, e pode usar o seu <code>$EDITOR</code>. Teclas do lumi dentro do editor:</p>
<KeyTable rows={[
  ['K', 'prévia do link'],
  ['g f', 'seguir o link'],
  ['g t / Space t t', 'marcar a tarefa'],
  ['g S', 'escolher o status da tarefa'],
  ['Space t n', 'transformar a tarefa em nota'],
  ['Space i t', 'inserir modelo'],
  ['Space p', 'prévia lado a lado'],
  ['Space y h / y b', 'copiar link do título / do bloco', 'web e Mac'],
  ['] ] / [ [', 'próximo / anterior título; ]1 … ]6 por nível'],
  ['] t / [ t', 'tarefas abertas; ]x a próxima feita'],
  ['] l · ] c', 'links · callouts'],
  ['g > / g <', 'rebaixar / promover título, indentar lista'],
]} />
<p>Objetos de texto de markdown: <code>ih ah</code> (seção), <code>il al</code> (link), <code>ic ac</code> (código), <code>ik ak</code>, <code>iq aq</code> (citação), <code>i| a|</code> (célula), <code>if af</code>.</p>

<h2>Leitura e prévia</h2>
<KeyTable rows={[
  ['j / k', 'rolar uma linha'],
  ['d / u · Ctrl-d / Ctrl-u', 'meia página'],
  ['Ctrl-f / Ctrl-b', 'página'],
  ['g g / G', 'início / fim'],
  ['i / e', 'editar'],
  ['H / L', 'nota anterior / seguinte', 'web e Mac'],
  ['q', 'fechar o painel'],
]} />

<h3>Ler com foco</h3>
<p>Na web, <kbd>Space</kbd> <kbd>v</kbd> <kbd>r</kbd> lê a nota no seu ritmo, com um trecho aceso por vez. <kbd>Space</kbd> pausa, <kbd>j</kbd>/<kbd>k</kbd> passam de frase, <kbd>+</kbd>/<kbd>-</kbd> mudam a velocidade e <kbd>Esc</kbd> sai.</p>

<h2>Exceções deliberadas</h2>
<ul>
  <li>Em quadros e canvas em edição, <kbd>H</kbd> <kbd>J</kbd> <kbd>K</kbd> <kbd>L</kbd> movem; a prévia vira <kbd>g</kbd> <kbd>h</kbd>.</li>
  <li><kbd>x</kbd> conclui no quadro, recorta no canvas; <kbd>g</kbd> <kbd>t</kbd> marca em todo lugar.</li>
  <li><kbd>d</kbd>/<kbd>u</kbd> rolam meia página na leitura e são operador/desfazer no resto.</li>
  <li><kbd>[</kbd>/<kbd>]</kbd> trocam de livro no explorador e na leitura, mas são movimentos no editor e na prévia.</li>
  <li>Atalhos com ⌘ só existem na web e no Mac.</li>
  <li>No terminal, leitor e prévia são buffers vim só de leitura; o canvas não tem modo de edição.</li>
  <li>Na visão de projeto, <kbd>1</kbd>…<kbd>6</kbd> escolhem a aba e <kbd>:</kbd> abre a linha de comando do lumi.</li>
</ul>
