<script lang="ts">
  import { release, releaseDate, assetWhat } from '../../../lib/release.ts';
</script>

<h1 id="doc-title" tabindex="-1">Install the apps</h1>
<p class="lede">lumi has three clients: the Mac app, the terminal (TUI) and the web. All of them open local books; to write with someone else, you sign in to an account on a <a href="/en/docs/servidor">lumi server</a>.</p>

<p>The apps are in <strong>Portuguese and English</strong>: the language follows the system, and you can pick one in Settings → Language.</p>

<div class="callout"><span class="t">{release.tag}{release.prerelease ? ': test version' : ''}</span>Released on {releaseDate('en')}. The files are on the <a href={release.page}>release page on GitHub</a>, next to <code>SHA256SUMS.txt</code>.{#if release.prerelease} If you prefer the stable version, use <a href={release.stable.page}>{release.stable.tag}</a>.{/if}</div>
{#if release.prerelease}
  <div class="callout warning"><span class="t">Already on {release.tag} on the Mac?</span>Do not go back to {release.stable.tag} while there is text waiting to be sent or held back: the old version can lose it. Wait for the pending notice to go away first.</div>
{/if}

<h2>Mac</h2>
<ol>
  <li>Download <a href={release.url(release.assets[0].file)}><code>{release.assets[0].file}</code></a> (universal: Apple Silicon and Intel, macOS 26 or newer).</li>
  <li>Drag Lumi to Applications.</li>
  <li>The app is ad hoc signed, with no Apple certificate, and <strong>not notarized</strong>. macOS blocks the first launch: allow it in System Settings → Privacy &amp; Security → <strong>Open Anyway</strong>, or run:</li>
</ol>
<pre>xattr -dr com.apple.quarantine /Applications/Lumi.app</pre>
<p>The Mac app and the terminal share the device's accounts (<code>~/.config/lumi/accounts.yaml</code>, no secrets). Each keeps its own session: the app in the Keychain, the terminal in <code>tokens.yaml</code>. When one signs in, the other can ask for a device link, and the app <strong>always asks</strong> before approving. Details in <a href="/en/docs/livros">Books and accounts</a>.</p>

<h2>Terminal</h2>
<div class="tablewrap"><table>
  <thead><tr><th>System</th><th>File</th></tr></thead>
  <tbody>
    {#each release.assets.slice(1) as a (a.file)}
      <tr><td>{a.os.replace('Terminal · ', '')} {assetWhat(a, 'en')}</td><td class="wrap"><a href={release.url(a.file)}><code>{a.file}</code></a></td></tr>
    {/each}
  </tbody>
</table></div>
<p>Extract it, put <code>lumi</code> on your <code>PATH</code> and sign in:</p>
<pre>lumi login https://your-server.example    <span class="c"># signs in to an account (server + username)</span>
lumi                                    <span class="c"># home: books, recent, today</span>
lumi accounts                           <span class="c"># accounts on this device</span>
lumi vault clone https://your-server.example/team
lumi open team/meetings/agenda          <span class="c"># opens in the Mac app, or on the web</span></pre>
<p>The terminal has a vim editor of its own (modes, registers, macros). If you prefer your <code>$VISUAL</code> or <code>$EDITOR</code>, pick it in Settings → Editor → <strong>Default editor</strong>; <kbd>E</kbd> opens the note in the other one. When you save, lumi sends a three-way diff against the version you started from, so nothing someone else wrote at the same time is lost. Images in the terminal use <code>timg</code>, <code>chafa</code> or <code>viu</code> if they are installed.</p>

<h2>Web</h2>
<p>The web client ships with the server: whoever hosts it opens the web port (by default <code>http://localhost:3000</code> in the local Compose). There is no public lumi instance; the web always points at a server someone hosts.</p>
<ul>
  <li>After the first visit, the service worker keeps the app and open notes stay in IndexedDB replicas: you can open and edit them offline.</li>
  <li>Published books have an anonymous reader at <code>/p/&lt;slug&gt;</code>, with no account and no cookies.</li>
</ul>

<h2>App for Linux and Windows</h2>
<div class="callout soon"><span class="t">In development, not released yet</span>A native app for Linux and Windows is being written. There is nothing to download yet. On those systems, use the terminal or the web.</div>

<h2>First run</h2>
<ol>
  <li>On the web and the Mac vim keys are on by default; turn them off in Settings → Vim → <strong>Vim keybindings</strong>. The terminal is vim only.</li>
  <li>Create a local book (a folder) or sign in to a server with an invite link.</li>
  <li>Press <kbd>-</kbd> to open the explorer and <kbd>Space</kbd> <kbd>Space</kbd> for commands. <kbd>?</kbd> shows every key.</li>
</ol>
