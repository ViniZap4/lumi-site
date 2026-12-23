<script lang="ts">
  import KeyTable from '../../KeyTable.svelte';
</script>

<h1 id="doc-title" tabindex="-1">Temas</h1>
<p class="lede">Web, Mac, terminal e painel de admin usam o mesmo catálogo: 73 temas, com os mesmos nomes e cores. Você também pode trazer o seu num arquivo.</p>

<h2>O catálogo</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Família</th><th>O que tem</th></tr></thead>
  <tbody>
    <tr><td>Luzes do lumi</td><td class="wrap">13 temas próprios: Lumi Noite, Lumi Dia, Lamparina, Vaga-lume, Maresia…</td></tr>
    <tr><td>Acessibilidade</td><td class="wrap">4: alto contraste e cores seguras, em versão noite e dia</td></tr>
    <tr><td>Orgulho</td><td class="wrap">26: cada bandeira em versão noite e dia</td></tr>
    <tr><td>Clássicos</td><td class="wrap">30: Tokyo Night, Catppuccin, Dracula, Gruvbox, Nord, Rosé Pine, Solarized…</td></tr>
  </tbody>
</table></div>
<p>As cores seguras foram conferidas com simulação de daltonismo, ainda não por pessoas daltônicas. Este site usa o mesmo catálogo: abra o seletor no topo da página.</p>

<h2>Escolher</h2>
<p>O tema escuro e o tema claro são duas escolhas. O modo diz qual vale: escuro, claro ou o do sistema.</p>
<p>Na web:</p>
<KeyTable rows={[
  ['j / k', 'andar pela lista'],
  ['/', 'filtrar por nome'],
  ['Enter', 'usar o tema'],
]} />
<ul>
  <li><strong>Web:</strong> Configurações → Aparência. A escolha fica no navegador.</li>
  <li><strong>Mac:</strong> nos ajustes de aparência, abra a lista. Digite para filtrar e ande com as setas.</li>
  <li><strong>Terminal:</strong> na linha do tema, nos ajustes de aparência, ou pela barra de comandos.</li>
</ul>

<h2>Trazer o seu</h2>
<p>Um tema é um arquivo YAML pequeno. Três cores bastam; o lumi calcula as outras.</p>
<pre>lumi-theme: 1
name: Pitanga
colors:
  background: "#1b1416"
  text: "#f0e4e1"
  primary: "#ff7a6b"</pre>
<ul>
  <li><strong>Mac e terminal:</strong> salve em <code>~/.config/lumi/themes/pitanga.yaml</code>. Os dois leem a mesma pasta, e uma mudança salva aparece na hora.</li>
  <li><strong>Web:</strong> no seletor, use “Adicionar tema…” ou solte o arquivo ali. Você vê o tema antes de guardar. Ele fica só naquele navegador.</li>
  <li>Se uma cor ficar difícil de ler, o lumi a corrige ao desenhar. O seu arquivo não muda.</li>
  <li>Um livro nunca troca o seu tema.</li>
</ul>

<h2>Importar de outros programas</h2>
<p>A web e o Mac também leem temas do iTerm, do Alacritty, de base16 e base24 e do VS Code. Nada é enviado para fora do aparelho.</p>

<h2>No terminal</h2>
<pre>lumi theme list                    <span class="c"># todos, com os seus</span>
lumi theme check pitanga.yaml      <span class="c"># diz o que está errado</span>
lumi theme export dracula          <span class="c"># um ponto de partida</span>
lumi theme credits                 <span class="c"># de onde vêm os clássicos</span></pre>
