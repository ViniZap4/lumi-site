<h1 id="doc-title" tabindex="-1">Contribuir</h1>
<p class="lede">O lumi é um monorepo com cada componente num submódulo próprio. Todos seguem <code>main</code>.</p>

<div class="tablewrap"><table>
  <thead><tr><th>Pasta</th><th>Repositório</th><th>Stack</th></tr></thead>
  <tbody>
    <tr><td><code>server/</code></td><td><a href="https://github.com/ViniZap4/lumi-server">lumi-server</a></td><td class="wrap">Go 1.26, Fiber, pgx, yrs (cgo)</td></tr>
    <tr><td><code>web-client/</code></td><td><a href="https://github.com/ViniZap4/lumi-web">lumi-web</a></td><td class="wrap">Svelte 5, Vite 7, CodeMirror 6, Yjs; painel de admin em SvelteKit</td></tr>
    <tr><td><code>apple-client/</code></td><td><a href="https://github.com/ViniZap4/lumi-apple">lumi-apple</a></td><td class="wrap">SwiftUI, Swift 6, yswift</td></tr>
    <tr><td><code>tui-client/</code></td><td><a href="https://github.com/ViniZap4/lumi-tui">lumi-tui</a></td><td class="wrap">Go, Bubbletea</td></tr>
    <tr><td><code>spec/</code></td><td><a href="https://github.com/ViniZap4/lumi-spec">lumi-spec</a></td><td class="wrap">vetores de conformidade, registro de operações, planejadores de referência</td></tr>
    <tr><td><code>site/</code></td><td><a href="https://github.com/ViniZap4/lumi-site">lumi-site</a></td><td class="wrap">este site: Svelte 5 e Vite, sem framework de CSS</td></tr>
  </tbody>
</table></div>

<pre>git clone --recurse-submodules https://github.com/ViniZap4/lumi.git
git submodule update --init --recursive   <span class="c"># se clonou sem</span></pre>

<p>Um app nativo para Linux e Windows, em Rust, está em desenvolvimento e ainda não foi lançado.</p>

<h2>Rodar cada parte</h2>
<pre><span class="c"># servidor</span>
cd server && make libyrs && docker compose up -d postgres && make migrate && make run
GOTOOLCHAIN=go1.26.12 go test ./...
make test-integration                     <span class="c"># federação entre dois servidores, precisa de Docker</span>

<span class="c"># web e painel</span>
cd web-client && npm install && npm run dev      <span class="c"># :5173</span>
npm test && npm run build && npx svelte-check
cd admin && npm install && npm run dev           <span class="c"># :5174</span>

<span class="c"># terminal</span>
cd tui-client && go build -o lumi . && ./lumi
go test ./... && go vet ./...
go test ./ui -update                      <span class="c"># regrava as renderizações de referência</span>

<span class="c"># Mac</span>
cd apple-client && make bootstrap && make open
swift test</pre>

<h2>Antes de mexer</h2>
<ul>
  <li>Sincronização ou livros: leia o <a href="https://github.com/ViniZap4/lumi/blob/main/docs/CRDT-CLIENT-PROTOCOL.md">protocolo de cliente</a> (normativo) e o <a href="https://github.com/ViniZap4/lumi/blob/main/docs/SPEC-LIVROS.md">SPEC-LIVROS</a>.</li>
  <li>Uma tecla: mude o <a href="https://github.com/ViniZap4/lumi/blob/main/docs/SPEC-KEYMAP.md">SPEC-KEYMAP</a> e os dados em <code>spec/vectors/keymap</code> juntos, e os três clientes.</li>
  <li>Movimento e visual: <a href="https://github.com/ViniZap4/lumi/blob/main/docs/DESIGN-LANGUAGE.md">DESIGN-LANGUAGE</a>; números de desempenho: <a href="https://github.com/ViniZap4/lumi/blob/main/docs/PERF-BUDGETS.md">PERF-BUDGETS</a>, que vence em caso de conflito.</li>
</ul>

<h2>Convenções</h2>
<ul>
  <li>Commits convencionais com escopo do módulo: <code>feat(server, notes): …</code>, <code>fix(web, editor): …</code>, <code>docs(…)</code>.</li>
  <li>Go: <code>gofmt</code>/<code>goimports</code>, erros explícitos, <code>domain.ErrValidation</code> para entrada inválida.</li>
  <li>Svelte: runes do Svelte 5, um componente por arquivo, partes pesadas (Yjs, CodeMirror) carregadas sob demanda.</li>
  <li>Testes obrigatórios em caminhos de segurança e de CRDT; os vetores da spec são compartilhados.</li>
  <li>Texto da interface e documentos de operação em pt-BR; código, comentários e specs em inglês.</li>
  <li>Pilares, nesta ordem: segurança/LGPD → desempenho → DX → escala → UX → UI → QA.</li>
</ul>

<h2>Licença</h2>
<p>O lumi é código aberto sob a <a href="https://www.gnu.org/licenses/agpl-3.0.html">AGPL-3.0</a>. Gratuito, para a comunidade: quem modificar e distribuir, ou oferecer como serviço, publica o código. Ao contribuir, você concorda que sua contribuição segue a mesma licença.</p>
