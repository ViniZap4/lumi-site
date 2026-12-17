<h1 id="doc-title" tabindex="-1">Organizations and access</h1>
<p class="lede">An optional layer for teams and companies: one organization per server, nested groups, book kinds, single sign-on, a second factor, restricted folders and an access history. All of it is opt-in.</p>

<div class="callout"><span class="t">Optional</span>A server with no organization, no identity provider and no folder rule behaves exactly as before: same routes, same answers, no new fields. SSO, MFA and the terminal's device flow work without an organization once they are configured.</div>

<h2>Organization and groups</h2>
<ul>
  <li><strong>One organization per server</strong>, created on the host: <code>lumi-server org create --name … --slug … --owner &lt;user&gt;</code>. Every existing account becomes a <code>member</code>. Org roles are <code>owner</code>, <code>admin</code>, <code>member</code> and <code>guest</code>; they are not book roles.</li>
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
  <li>Group and organization books are grouped on Início (the home); People shows the groups with access to the book.</li>
  <li>Losing access is safe: the app drops the local copies without offering an export, and makes an offline conflict copy only when the note was really deleted.</li>
</ul>

<h2>Single sign-on</h2>
<ul>
  <li><strong>OIDC</strong> (code + PKCE), for providers such as Entra ID, Google, Keycloak and Authentik, plus a <strong>GitHub</strong> adapter. Several providers per server, configured by server admins through the admin API.</li>
  <li>Accounts link by the provider's <code>(issuer, sub)</code>. Linking by email needs a verified email, an allowed domain and the local account's password. Claims never make anyone an admin.</li>
  <li>The web and the Mac show “sign in with …” buttons only when the server has a provider.</li>
  <li><strong>Terminal:</strong> <code>lumi login --sso &lt;server&gt;</code> runs lumi's device flow: the terminal shows a code and a URL, and you approve it in the browser (<code>/#/dispositivo</code>). The page never approves by itself; the click is yours.</li>
  <li>Password login can be limited to admins or turned off, but only from a working SSO admin session, so nobody gets locked out. On the host, <code>lumi-server policy set password_login enabled</code> always brings it back.</li>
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
<div class="callout warning"><span class="t">Access control, not secrecy from the operator</span>The server, the database and the backups still hold the text. Secrecy from whoever runs the server is the job of sealed books, which are still a design (<a href="/en/docs/espelhos">Mirrors and publishing</a>).</div>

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
  <li>Register each identity provider with the callback <code>https://&lt;api&gt;/api/auth/sso/&lt;id&gt;/callback</code>.</li>
  <li>Behind a proxy, list it in <code>LUMI_TRUSTED_PROXIES</code> so rate limits and the device approval page see the real client address.</li>
  <li>Choose <code>LUMI_MFA_POLICY</code> and whether to turn on <code>LUMI_AUDIT_PRUNE</code>.</li>
</ol>
<p>The full model, threat model and conformance vectors are in <a href="https://github.com/ViniZap4/lumi/blob/main/docs/SPEC-ENTERPRISE.md" rel="noopener"><code>docs/SPEC-ENTERPRISE.md</code></a>.</p>

<div class="callout soon"><span class="t">Planned, not released</span>Token exchange for trusted backends and federation v2 (trust between servers per organization, groups across servers) are the next steps, planned for v0.5.0. Until then, restricted notes never travel over a federation link.</div>
