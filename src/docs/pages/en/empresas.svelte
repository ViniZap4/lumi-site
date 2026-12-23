<h1 id="doc-title" tabindex="-1">Organizations and access</h1>
<p class="lede">An optional layer for teams and companies: signing in with an account people already have, a second factor, groups, book kinds, restricted folders and access history.</p>

<div class="callout"><span class="t">Optional</span>A server with no organization, no identity provider and no folder rule behaves exactly as before: same routes, same answers, no new fields. SSO, MFA and the terminal's device flow work without an organization once they are configured.</div>

<h2>Organization and groups</h2>
<ul>
  <li><strong>One organization per server</strong>, created on the host: <code>lumi-server org create --name … --slug … --owner &lt;user&gt;</code>. Every existing account becomes a <code>member</code>. Org roles are <code>owner</code>, <code>admin</code>, <code>member</code> and <code>guest</code>; they are not book roles. Several organizations on one server are in development and not released yet.</li>
  <li><strong>Groups nest up to 5 levels.</strong> A grant to a group reaches its sub-groups. Group roles: <code>owner</code>, <code>maintainer</code>, <code>member</code>.</li>
  <li><strong>The effective role</strong> is the union of every source (direct membership, group grants, the organization), then ceilings: archived, read-only book, mirror, agent. There are no deny rules except restricted folders.</li>
</ul>

<h2>Book kinds</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Kind</th><th>For</th></tr></thead>
  <tbody>
    <tr><td><code>standard</code></td><td class="wrap">every book that already exists; the default</td></tr>
    <tr><td><code>personal</code></td><td class="wrap">the owner only: no grants, invites, federation or publishing</td></tr>
    <tr><td><code>group</code></td><td class="wrap">a team's book, owned by a group</td></tr>
    <tr><td><code>org</code></td><td class="wrap">company-wide books, such as a handbook</td></tr>
  </tbody>
</table></div>
<p><strong>Admins manage, they don't read.</strong> Org and server admins see personal books as metadata only. Adding yourself to a group or org book is audited and announced to the book's admins.</p>

<h2>In the apps</h2>
<ul>
  <li><strong>Access seal:</strong> the book shows your level and where it comes from (“via group …”), and a read-only seal when you can only read.</li>
  <li>Group and organization books are grouped on Home; People shows the groups with access to the book.</li>
  <li>When a note moves into a restricted folder you cannot see, the app drops its local copies without offering an export or making a conflict copy.</li>
</ul>

<h2>Signing in with Microsoft, Google, GitHub and others</h2>
<p>Whoever hosts the server sets up the providers in the panel, under <strong>Sign-in → Identity providers</strong>. Microsoft, Google, Keycloak, Authentik and GitHub have a ready starting point; anything else that speaks OIDC works too. lumi ships with no provider turned on: each server uses its own registration.</p>
<p>First, set <code>LUMI_SECRET_KEY</code> (<a href="/en/docs/configuracao">how, with Compose</a>). Without it the panel does not save the provider and answers <code>409 secret_key_missing</code>.</p>
<ol>
  <li>At the provider, create the application and copy its id and secret. GitHub asks for a return address already: enter your lumi’s for now.</li>
  <li>In the panel, save the provider with that id and secret. It starts turned off, and the secret is not shown again.</li>
  <li>Copy the return address the panel shows and register it at the provider. It contains the id lumi has just created: <code>https://&lt;api&gt;/api/auth/sso/&lt;id&gt;/callback</code>.</li>
  <li>Test the connection, turn the provider on and sign in with a test account.</li>
</ol>
<p>The connection test shows that the provider answers. It does not prove that the id and the secret are right: only the first sign-in does. After that, the “sign in with …” buttons are on the web and the Mac, with an icon of their own for Microsoft, Google and GitHub.</p>
<div class="callout"><span class="t">Microsoft</span>The setup follows Microsoft's documentation, but it has not been tested with a real Entra ID organization yet. Sign in with a test account before opening it to everyone.</div>

<h3>Who gets in</h3>
<ul>
  <li><strong>Access requests:</strong> someone who signs in with the provider and has no account waits under <strong>Sign-in → Access requests</strong>. The admin creates the account, links it to an existing user, blocks or forgets the request. It works with public sign-up closed. It can be turned off per provider.</li>
  <li><strong>Linking to an existing account</strong> needs that person's confirmation, within 7 days, in Settings → Accounts → External sign-ins.</li>
  <li><strong>Domain rules:</strong> in each provider, an email domain can create the account by itself (and put the person in groups), ask for approval, or block. Domains with no rule follow a general one, which asks or blocks. The domain must match exactly, without subdomains.</li>
  <li><strong>Microsoft and domains:</strong> name the accepted directories (tenants). The domain of the user name counts only if the directory is on that list and the person is not a guest in it; otherwise the general rule applies. The directory of personal Microsoft accounts is refused.</li>
  <li><strong>Google and domains:</strong> a company domain counts only if the account belongs to its Workspace. A personal account made with the company address does not count.</li>
  <li><strong>Username:</strong> it comes from what the provider sends, only the part before the @. If it is taken, it gets <code>-2</code>, <code>-3</code>. When approving a request, the admin can choose another. After that it does not change. Accounts made by this sign-in before v0.5.0-rc3 may show the domain in the name (<code>ana-example.com</code>): look at them in People.</li>
  <li><strong>The provider's groups</strong> can map to lumi groups. Nothing that comes from the provider makes anyone an admin.</li>
</ul>

<h3>Terminal and password</h3>
<ul>
  <li><strong>Terminal:</strong> <code>lumi login --sso &lt;server&gt;</code> shows a code and an address, and you approve in the browser (<code>/#/dispositivo</code>) or in the Mac app. The page never approves by itself; the click is yours.</li>
  <li>Password sign-in can be kept for admins only or turned off, but only from an admin SSO session that works, so nobody gets locked out. On the host, <code>lumi-server policy set password_login enabled</code> always brings it back.</li>
</ul>

<h2>Second factor (MFA)</h2>
<ul>
  <li><strong>TOTP</strong> (authenticator apps) and 10 single-use <strong>recovery codes</strong>. Passkeys are not built yet.</li>
  <li>Enrol and remove the factor in the account settings (web and Mac) or with <code>lumi mfa</code> in the terminal. Login asks for the code, also after SSO.</li>
  <li>Policy <code>off</code>, <code>optional</code>, <code>required</code> or <code>required_for_admins</code>. When a factor is required and missing, the login opens an enrolment-only session instead of refusing.</li>
  <li>Sensitive actions ask for the password (and the factor) again. A lost factor: recovery codes, an admin reset, or <code>lumi-server user mfa-reset</code> on the host.</li>
</ul>

<h2>Restricted folders</h2>
<ul>
  <li>A folder whose notes and attachments only an allow-list can see. Everyone else doesn't see them anywhere: lists, search, links, counts, audit or federation. A hidden note answers exactly like a note that doesn't exist.</li>
  <li>The apps show a <strong>lock</strong> on restricted folders. When a rule takes away a note you have open, it closes with “no access” and its local copies go away.</li>
  <li>Renaming a restricted folder takes the rule with it, in one operation on the server.</li>
</ul>
<div class="callout warning"><span class="t">Access control, not secrecy from the operator</span>The server, the database and the backups still hold the text. Secrecy from whoever runs the server is the job of sealed books, which are still a design (<a href="/en/docs/espelhos">Federation and publishing</a>).</div>

<h2>Audit retention and access history</h2>
<ul>
  <li>With an organization, the audit retention is set in the organization (365 days suggested, 30 to 3650); without one, <code>LUMI_AUDIT_RETENTION_DAYS</code> still applies.</li>
  <li>Nothing is deleted unless the operator sets <code>LUMI_AUDIT_PRUNE=on</code>; the prune then runs nightly and leaves a summary row.</li>
  <li>The <strong>access history</strong> answers “who had access to this book on this date”, through grants, groups and organization changes. The audit exports as CSV or NDJSON, with no note content.</li>
</ul>

<h2>Self-hosting for an organization</h2>
<p>The deploy guide in <a href="https://github.com/ViniZap4/lumi/blob/main/deploy/README.md" rel="noopener"><code>deploy/README.md</code></a> covers the whole setup (in Portuguese); in short:</p>
<ol>
  <li>Set <code>LUMI_SECRET_KEY</code> (base64 of 32 random bytes, e.g. <code>openssl rand -base64 32</code>) or <code>LUMI_SECRET_KEY_FILE</code>: it seals the TOTP seeds and the providers' secrets. Without it, nobody can enrol TOTP.</li>
  <li>Create the organization on the host with <code>lumi-server org create</code>.</li>
  <li>Set up each identity provider in the panel. The callback uses <code>LUMI_PUBLIC_BASE_URL</code>.</li>
  <li>Behind a proxy, list it in <code>LUMI_TRUSTED_PROXIES</code> so rate limits and the device approval page see the real client address.</li>
  <li>Choose <code>LUMI_MFA_POLICY</code> and whether to turn on <code>LUMI_AUDIT_PRUNE</code>.</li>
</ol>
<p>The full model, threat model and conformance vectors are in <a href="https://github.com/ViniZap4/lumi/blob/main/docs/SPEC-ENTERPRISE.md" rel="noopener"><code>docs/SPEC-ENTERPRISE.md</code></a>.</p>

<h2>Trusted backends and other servers</h2>
<ul>
  <li><strong>Token exchange:</strong> a backend of yours that already signed the person in at the same OIDC provider can get a short lumi session on their behalf. It is off by default; turn it on with <code>LUMI_TOKEN_EXCHANGE=on</code> and a registration made by the admin. See the <a href="/en/docs/api">API</a>.</li>
  <li><strong>Trusted servers:</strong> groups and restricted folders can hold across servers that trust each other. See <a href="/en/docs/espelhos">Federation and publishing</a>.</li>
</ul>
