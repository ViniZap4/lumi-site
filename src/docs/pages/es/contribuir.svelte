<h1 id="doc-title" tabindex="-1">Contribuir</h1>
<p class="lede">lumi es un monorepo con cada componente en un submódulo propio. Todos siguen <code>main</code>.</p>

<div class="tablewrap"><table>
  <thead><tr><th>Carpeta</th><th>Repositorio</th><th>Stack</th></tr></thead>
  <tbody>
    <tr><td><code>server/</code></td><td><a href="https://github.com/ViniZap4/lumi-server">lumi-server</a></td><td class="wrap">Go 1.26, Fiber, pgx, yrs (cgo)</td></tr>
    <tr><td><code>web-client/</code></td><td><a href="https://github.com/ViniZap4/lumi-web">lumi-web</a></td><td class="wrap">Svelte 5, Vite 7, CodeMirror 6, Yjs; panel de admin en SvelteKit</td></tr>
    <tr><td><code>apple-client/</code></td><td><a href="https://github.com/ViniZap4/lumi-apple">lumi-apple</a></td><td class="wrap">SwiftUI, Swift 6, yswift</td></tr>
    <tr><td><code>tui-client/</code></td><td><a href="https://github.com/ViniZap4/lumi-tui">lumi-tui</a></td><td class="wrap">Go, Bubbletea</td></tr>
    <tr><td><code>spec/</code></td><td><a href="https://github.com/ViniZap4/lumi-spec">lumi-spec</a></td><td class="wrap">vectores de conformidad, registro de operaciones, planificadores de referencia</td></tr>
    <tr><td><code>site/</code></td><td><a href="https://github.com/ViniZap4/lumi-site">lumi-site</a></td><td class="wrap">este sitio: Svelte 5 y Vite, sin framework de CSS</td></tr>
  </tbody>
</table></div>

<pre>git clone --recurse-submodules https://github.com/ViniZap4/lumi.git
git submodule update --init --recursive   <span class="c"># si clonaste sin ellos</span></pre>

<p>Una app nativa para Linux y Windows, en Rust, está en desarrollo y todavía no se publicó.</p>

<h2>Ejecutar cada parte</h2>
<pre><span class="c"># servidor</span>
cd server && make libyrs && docker compose up -d postgres && make migrate && make run
GOTOOLCHAIN=go1.26.12 go test ./...
make test-integration                     <span class="c"># federación entre dos servidores, necesita Docker</span>

<span class="c"># web y panel</span>
cd web-client && npm install && npm run dev      <span class="c"># :5173</span>
npm test && npm run build && npx svelte-check
cd admin && npm install && npm run dev           <span class="c"># :5174</span>

<span class="c"># terminal</span>
cd tui-client && go build -o lumi . && ./lumi
go test ./... && go vet ./...
go test ./ui -update                      <span class="c"># regenera los renders de referencia</span>

<span class="c"># Mac</span>
cd apple-client && make bootstrap && make open
swift test</pre>

<h2>Antes de tocar algo</h2>
<ul>
  <li>Sincronización o libros: lee el <a href="https://github.com/ViniZap4/lumi/blob/main/docs/CRDT-CLIENT-PROTOCOL.md">protocolo de cliente</a> (normativo) y el <a href="https://github.com/ViniZap4/lumi/blob/main/docs/SPEC-LIVROS.md">SPEC-LIVROS</a>.</li>
  <li>Una tecla: cambia el <a href="https://github.com/ViniZap4/lumi/blob/main/docs/SPEC-KEYMAP.md">SPEC-KEYMAP</a> y los datos en <code>spec/vectors/keymap</code> juntos, y los tres clientes.</li>
  <li>Movimiento y lo visual: <a href="https://github.com/ViniZap4/lumi/blob/main/docs/DESIGN-LANGUAGE.md">DESIGN-LANGUAGE</a>; números de rendimiento: <a href="https://github.com/ViniZap4/lumi/blob/main/docs/PERF-BUDGETS.md">PERF-BUDGETS</a>, que gana en caso de conflicto.</li>
</ul>

<h2>Convenciones</h2>
<ul>
  <li>Commits convencionales con el alcance del módulo: <code>feat(server, notes): …</code>, <code>fix(web, editor): …</code>, <code>docs(…)</code>.</li>
  <li>Go: <code>gofmt</code>/<code>goimports</code>, errores explícitos, <code>domain.ErrValidation</code> para entradas inválidas.</li>
  <li>Svelte: runes de Svelte 5, un componente por archivo, partes pesadas (Yjs, CodeMirror) cargadas bajo demanda.</li>
  <li>Pruebas obligatorias en rutas de seguridad y de CRDT; los vectores de la spec son compartidos.</li>
  <li>Textos de la interfaz y documentos de operación en pt-BR; código, comentarios y specs en inglés.</li>
  <li>Pilares, en este orden: seguridad/LGPD → rendimiento → DX → escala → UX → UI → QA.</li>
</ul>

<h2>Licencia</h2>
<p>lumi es código abierto bajo la <a href="https://www.gnu.org/licenses/agpl-3.0.html">AGPL-3.0</a>. Gratuito, para la comunidad: quien lo modifique y lo distribuya, o lo ofrezca como servicio, publica el código. Al contribuir, aceptas que tu contribución queda bajo la misma licencia.</p>
