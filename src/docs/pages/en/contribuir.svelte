<h1 id="doc-title" tabindex="-1">Contribute</h1>
<p class="lede">lumi is a monorepo with each component in its own submodule. They all track <code>main</code>.</p>

<div class="tablewrap"><table>
  <thead><tr><th>Folder</th><th>Repository</th><th>Stack</th></tr></thead>
  <tbody>
    <tr><td><code>server/</code></td><td><a href="https://github.com/ViniZap4/lumi-server">lumi-server</a></td><td class="wrap">Go 1.26, Fiber, pgx, yrs (cgo)</td></tr>
    <tr><td><code>web-client/</code></td><td><a href="https://github.com/ViniZap4/lumi-web">lumi-web</a></td><td class="wrap">Svelte 5, Vite 7, CodeMirror 6, Yjs; admin panel in SvelteKit</td></tr>
    <tr><td><code>apple-client/</code></td><td><a href="https://github.com/ViniZap4/lumi-apple">lumi-apple</a></td><td class="wrap">SwiftUI, Swift 6, yswift</td></tr>
    <tr><td><code>tui-client/</code></td><td><a href="https://github.com/ViniZap4/lumi-tui">lumi-tui</a></td><td class="wrap">Go, Bubbletea</td></tr>
    <tr><td><code>spec/</code></td><td><a href="https://github.com/ViniZap4/lumi-spec">lumi-spec</a></td><td class="wrap">conformance vectors, operations registry, reference planners</td></tr>
    <tr><td><code>site/</code></td><td><a href="https://github.com/ViniZap4/lumi-site">lumi-site</a></td><td class="wrap">this site: Svelte 5 and Vite, no CSS framework</td></tr>
  </tbody>
</table></div>

<pre>git clone --recurse-submodules https://github.com/ViniZap4/lumi.git
git submodule update --init --recursive   <span class="c"># if you cloned without them</span></pre>

<p>A native app for Linux and Windows, in Rust, is in development and not released yet.</p>

<h2>Running each part</h2>
<pre><span class="c"># server</span>
cd server && make libyrs && docker compose up -d postgres && make migrate && make run
GOTOOLCHAIN=go1.26.12 go test ./...
make test-integration                     <span class="c"># federation between two servers, needs Docker</span>

<span class="c"># web and panel</span>
cd web-client && npm install && npm run dev      <span class="c"># :5173</span>
npm test && npm run build && npx svelte-check
cd admin && npm install && npm run dev           <span class="c"># :5174</span>

<span class="c"># terminal</span>
cd tui-client && go build -o lumi . && ./lumi
go test ./... && go vet ./...
go test ./ui -update                      <span class="c"># rewrites the golden renders</span>

<span class="c"># Mac</span>
cd apple-client && make bootstrap && make open
swift test</pre>

<h2>Before you change things</h2>
<ul>
  <li>Sync or books: read the <a href="https://github.com/ViniZap4/lumi/blob/main/docs/CRDT-CLIENT-PROTOCOL.md">client protocol</a> (normative) and <a href="https://github.com/ViniZap4/lumi/blob/main/docs/SPEC-LIVROS.md">SPEC-LIVROS</a>.</li>
  <li>A key: change <a href="https://github.com/ViniZap4/lumi/blob/main/docs/SPEC-KEYMAP.md">SPEC-KEYMAP</a> and the data in <code>spec/vectors/keymap</code> together, and all three clients.</li>
  <li>Motion and visuals: <a href="https://github.com/ViniZap4/lumi/blob/main/docs/DESIGN-LANGUAGE.md">DESIGN-LANGUAGE</a>; performance numbers: <a href="https://github.com/ViniZap4/lumi/blob/main/docs/PERF-BUDGETS.md">PERF-BUDGETS</a>, which wins in a conflict.</li>
</ul>

<h2>Conventions</h2>
<ul>
  <li>Conventional commits with the module scope: <code>feat(server, notes): …</code>, <code>fix(web, editor): …</code>, <code>docs(…)</code>.</li>
  <li>Go: <code>gofmt</code>/<code>goimports</code>, explicit errors, <code>domain.ErrValidation</code> for invalid input.</li>
  <li>Svelte: Svelte 5 runes, one component per file, heavy parts (Yjs, CodeMirror) loaded on demand.</li>
  <li>Tests are required on security and CRDT paths; the spec's vectors are shared.</li>
  <li>UI copy and ops docs in pt-BR; code, comments and specs in English.</li>
  <li>Pillars, in this order: security/LGPD → performance → DX → scale → UX → UI → QA.</li>
</ul>

<h2>License</h2>
<p>lumi is open source under the <a href="https://www.gnu.org/licenses/agpl-3.0.html">AGPL-3.0</a>. Free, for the community: anyone who modifies and distributes it, or offers it as a service, publishes the code. By contributing, you agree that your contribution is under the same license.</p>
