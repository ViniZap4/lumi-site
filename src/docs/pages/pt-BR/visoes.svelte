<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Visões: Kanban, Canvas, tabelas</h1>
<p class="lede">Toda nota abre em <strong>Leitura</strong>, <strong>Ao vivo</strong> (edição com prévia na linha) ou <strong>Fonte</strong>, com a prévia lado a lado (<kbd>Space</kbd> <kbd>p</kbd>). Quadros e canvas são visões registradas sobre o mesmo arquivo, sempre com uma volta para a Fonte.</p>

<div class="callout tip"><span class="t">Uma regra para todas as visões</span>Toda mudança vira uma edição mínima no texto, nunca “substituir tudo”, e cada gesto é um passo de desfazer. Por isso duas pessoas podem mexer no mesmo quadro ao mesmo tempo.</div>

<h2>Kanban</h2>
<p>Uma nota com <code>kanban-plugin: board</code> no frontmatter abre como quadro: cada <code>## Título</code> é uma coluna, cada <code>- [ ]</code> é um cartão. É o formato do plugin Kanban do Obsidian (<a href="/docs/arquivos">exemplo</a>). Concluído é a coluna: levar o cartão para <code>**Complete**</code> marca o <code>[x]</code>.</p>
<p>Modos: Leitura (padrão; mover e concluir ainda funcionam), Edição e Fonte. Filtros <strong>Vencendo</strong> e <strong>Atrasados</strong> e uma visão de <strong>Calendário</strong>, onde soltar um cartão num dia muda a data dele.</p>
<KeyTable caption="Quadro em leitura" rows={[
  ['j / k / Tab', 'passar de cartão em cartão'],
  ['H / L / J', 'mover o cartão', 'para cima é Shift-↑, porque K é a prévia'],
  ['x / g t', 'concluir'],
  ['o', 'abrir ao lado'],
  ['g S', 'escolher o status da tarefa'],
  ['i / e', 'editar'],
]} />
<KeyTable caption="Quadro em edição" rows={[
  ['h / l · j / k', 'coluna · cartão'],
  ['H J K L', 'mover o cartão', 'a prévia aqui é g h'],
  ['a / o / O', 'cartão novo no fim / abaixo / acima'],
  ['A', 'coluna nova'],
  ['Enter / i', 'editar o cartão'],
  ['d d', 'apagar o cartão (confirma na linha)'],
  ['r · < >', 'renomear · mover a coluna'],
  ['/', 'filtrar o quadro'],
  ['u / Ctrl-r', 'desfazer / refazer'],
  ['Esc', 'voltar à leitura'],
]} />

<h2>Canvas</h2>
<p>Arquivos <code>.canvas</code> são JSON Canvas 1.0, o mesmo formato do Obsidian: nós de texto, arquivo, link e grupo, e arestas entre eles. Um nó de arquivo pode mostrar só um trecho (<code>#Título</code> ou <code>#^id</code>). Web e Mac editam; o terminal desenha o canvas só para leitura.</p>
<KeyTable rows={[
  ['Tab / Shift-Tab', 'próximo / anterior nó'],
  ['h j k l', 'ir ao nó na direção (sem seleção, move a vista)'],
  ['+ / _', 'aproximar / afastar', 'também z i e z o; - nunca dá zoom: é o explorador'],
  ['0', 'enquadrar tudo', 'também z f'],
  ['g f', 'abrir o arquivo do nó'],
  ['a t / a f / a l / a g', 'novo nó de texto / arquivo / link / grupo', 'edição, web e Mac'],
  ['H J K L', 'empurrar o nó', 'grade de 20 unidades; Alt solta'],
  ['c 1 … c 6 / c 0', 'cor do nó'],
  ['d d', 'apagar o nó'],
]} />
<p>Nós novos aparecem com uma leve mola; arestas se desenham a partir da origem. Um canvas pode ser organizado como <strong>Linha do tempo</strong> pelas datas dos nós.</p>

<h2>Tabelas</h2>
<p>Tabelas GFM se realinham sozinhas com <kbd>Tab</kbd> e <kbd>Enter</kbd> e viram uma grade editável em Ao vivo e Leitura (web e Mac, livros com permissão de escrita). No modo normal, dentro de uma tabela, <kbd>Space</kbd> <kbd>|</kbd> abre o grupo de comandos:</p>
<KeyTable rows={[
  ['o / O', 'linha abaixo / acima'],
  ['d / y', 'apagar / duplicar a linha'],
  ['j / k', 'mover a linha'],
  ['a / i', 'coluna à direita / à esquerda'],
  ['D', 'apagar a coluna'],
  ['h / l', 'mover a coluna'],
  ['< = >', 'alinhar à esquerda / centro / direita'],
  ['s / S', 'ordenar crescente / decrescente', 'números e acentos no padrão pt-BR'],
  ['f', 'formatar a tabela'],
]} />

<h2>Zen</h2>
<p><kbd>Space</kbd> <kbd>z</kbd> (ou <code>:zen</code>, ou ⌃⌘Z no Mac) esconde tudo que não é a página. Exceções (offline, pendente, conflito, erro) continuam visíveis num canto. No Mac, o canto superior esquerdo revela os botões da janela. Fica salvo por aparelho.</p>
