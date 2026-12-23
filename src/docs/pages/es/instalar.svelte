<script lang="ts">
  import { release, releaseDate, assetWhat } from '../../../lib/release.ts';
</script>

<h1 id="doc-title" tabindex="-1">Instalar las apps</h1>
<p class="lede">lumi tiene tres clientes: la app de Mac, la terminal (TUI) y la web. Todos abren libros locales; para escribir con alguien más, inicias sesión en una cuenta de un <a href="/es/docs/servidor">servidor lumi</a>.</p>

<p>Las apps están en <strong>portugués e inglés</strong> (todavía no en español; con el sistema en español usan inglés): el idioma sigue al del sistema, y puedes elegirlo en Settings → Language (Ajustes → Idioma).</p>

<div class="callout"><span class="t">{release.tag}{release.prerelease ? ': versión de prueba' : ''}</span>Publicada el {releaseDate('es')}. Los archivos están en la <a href={release.page}>página de la versión en GitHub</a>, junto con <code>SHA256SUMS.txt</code>.{#if release.prerelease} Si prefieres la versión estable, usa la <a href={release.stable.page}>{release.stable.tag}</a>.{/if}</div>
{#if release.prerelease}
  <div class="callout warning"><span class="t">¿Ya usas la {release.tag} en la Mac?</span>No vuelvas a la {release.stable.tag} mientras haya textos por enviar o retenidos: la versión anterior puede perderlos. Espera a que desaparezca el aviso de pendientes.</div>
{/if}

<h2>Mac</h2>
<ol>
  <li>Descarga <a href={release.url(release.assets[0].file)}><code>{release.assets[0].file}</code></a> (universal: Apple Silicon y Intel, macOS 26 o más reciente).</li>
  <li>Arrastra Lumi a Aplicaciones.</li>
  <li>La app tiene firma ad hoc, sin certificado de Apple, y <strong>no está notarizada</strong>. macOS bloquea la primera apertura: permítela en Ajustes del Sistema → Privacidad y seguridad → <strong>Abrir de todos modos</strong>, o ejecuta:</li>
</ol>
<pre>xattr -dr com.apple.quarantine /Applications/Lumi.app</pre>
<p>La app de Mac y la terminal comparten las cuentas del equipo (<code>~/.config/lumi/accounts.yaml</code>, sin secretos). Cada una guarda su propia sesión: la app en el Llavero, la terminal en <code>tokens.yaml</code>. Cuando una inicia sesión, la otra puede pedir un enlace de dispositivo, y la app <strong>siempre pregunta</strong> antes de aprobar. Detalles en <a href="/es/docs/livros">Libros y cuentas</a>.</p>

<h2>Terminal</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Sistema</th><th>Archivo</th></tr></thead>
  <tbody>
    {#each release.assets.slice(1) as a (a.file)}
      <tr><td>{a.os.replace('Terminal · ', '')} {assetWhat(a, 'es')}</td><td class="wrap"><a href={release.url(a.file)}><code>{a.file}</code></a></td></tr>
    {/each}
  </tbody>
</table></div>
<p>Descomprime, pon <code>lumi</code> en tu <code>PATH</code> e inicia sesión:</p>
<pre>lumi login https://tu-servidor.example    <span class="c"># inicia sesión en una cuenta (servidor + usuario)</span>
lumi                                    <span class="c"># inicio: libros, recientes, hoy</span>
lumi accounts                           <span class="c"># cuentas del equipo</span>
lumi vault clone https://tu-servidor.example/equipo
lumi open equipo/reuniones/agenda       <span class="c"># abre en la app de Mac, o en la web</span></pre>
<p>La terminal tiene su propio editor vim (modos, registros, macros). Si prefieres tu <code>$VISUAL</code> o <code>$EDITOR</code>, elígelo en Settings → Editor → <strong>Default editor</strong> (editor predeterminado); <kbd>E</kbd> abre la nota en el otro. Al guardar, lumi envía un diff de tres vías contra la versión de la que partiste, así que no se pierde nada de lo que otra persona escribió al mismo tiempo. Las imágenes en la terminal usan <code>timg</code>, <code>chafa</code> o <code>viu</code> si están instalados.</p>

<h2>Web</h2>
<p>El cliente web viene con el servidor: quien lo aloja abre el puerto de la web (por defecto <code>http://localhost:3000</code> en el Compose local). No hay una instancia pública de lumi; la web siempre apunta a un servidor que alguien aloja.</p>
<ul>
  <li>Después de la primera visita, el service worker guarda la app y las notas abiertas quedan en réplicas en IndexedDB: puedes abrirlas y editarlas sin conexión.</li>
  <li>Los libros publicados tienen un lector anónimo en <code>/p/&lt;slug&gt;</code>, sin cuenta y sin cookies.</li>
</ul>

<h2>App para Linux y Windows</h2>
<div class="callout soon"><span class="t">En desarrollo, todavía no publicada</span>Se está escribiendo una app nativa para Linux y Windows. Todavía no hay nada para descargar. En esos sistemas, usa la terminal o la web.</div>

<h2>La primera vez</h2>
<ol>
  <li>En la web y en la Mac las teclas de vim vienen activadas; se desactivan en Settings → Vim → <strong>Vim keybindings</strong> (Configurações → Vim → Teclas do vim en portugués). La terminal es solo vim.</li>
  <li>Crea un libro local (una carpeta) o entra a un servidor con un enlace de invitación.</li>
  <li>Presiona <kbd>-</kbd> para abrir el explorador y <kbd>Space</kbd> <kbd>Space</kbd> para los comandos. <kbd>?</kbd> muestra todas las teclas.</li>
</ol>
