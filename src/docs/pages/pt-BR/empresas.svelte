<h1 id="doc-title" tabindex="-1">Organizações e acesso</h1>
<p class="lede">Uma camada opcional para times e empresas: entrar com uma conta que a pessoa já tem, segundo fator, grupos, tipos de livro, pastas restritas e histórico de acesso.</p>

<div class="callout"><span class="t">Opcional</span>Um servidor sem organização, sem provedor de identidade e sem regra de pasta funciona exatamente como antes: as mesmas rotas, as mesmas respostas, nenhum campo novo. SSO, MFA e o login por dispositivo do terminal funcionam sem organização, depois de configurados.</div>

<h2>Organização e grupos</h2>
<ul>
  <li><strong>Uma organização por servidor</strong>, criada no host: <code>lumi-server org create --name … --slug … --owner &lt;usuário&gt;</code>. Toda conta que já existe vira <code>member</code>. Várias organizações no mesmo servidor estão em desenvolvimento e ainda não foram lançadas. Os papéis da organização são <code>owner</code>, <code>admin</code>, <code>member</code> e <code>guest</code>; não são papéis de livro.</li>
  <li><strong>Grupos se aninham em até 5 níveis.</strong> Uma concessão a um grupo alcança os subgrupos. Papéis no grupo: <code>owner</code>, <code>maintainer</code>, <code>member</code>.</li>
  <li><strong>O papel efetivo</strong> é a união de todas as fontes (membro direto, concessões a grupos, a organização), depois os tetos: arquivado, livro somente leitura, espelho, agente. Não há regra de negar, exceto as pastas restritas.</li>
</ul>

<h2>Tipos de livro</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Tipo</th><th>Para</th></tr></thead>
  <tbody>
    <tr><td><code>standard</code></td><td class="wrap">todo livro que já existe; o padrão</td></tr>
    <tr><td><code>personal</code></td><td class="wrap">só o dono: sem concessões, convites, federação ou publicação</td></tr>
    <tr><td><code>group</code></td><td class="wrap">o livro de um time, de um grupo</td></tr>
    <tr><td><code>org</code></td><td class="wrap">livros da empresa toda, como um manual</td></tr>
  </tbody>
</table></div>
<p><strong>Admins administram, não leem.</strong> Admins da organização e do servidor veem livros pessoais só como metadados. Entrar por conta própria num livro de grupo ou da organização fica na auditoria e é avisado aos admins do livro.</p>

<h2>Nos apps</h2>
<ul>
  <li><strong>Selo de acesso:</strong> o livro mostra seu nível e de onde ele vem (“via grupo …”), e um selo de somente leitura quando você só pode ler.</li>
  <li>Livros de grupo e da organização aparecem agrupados no Início; Pessoas mostra os grupos com acesso ao livro.</li>
  <li>Quando uma nota passa para uma pasta restrita que você não vê, o app apaga as cópias locais dela sem oferecer exportar nem criar cópia de conflito.</li>
</ul>

<h2>Entrar com Microsoft, Google, GitHub e outros</h2>
<p>Quem hospeda o servidor cadastra os provedores no painel, em <strong>Entrada → Provedores de identidade</strong>. Há um começo pronto para Microsoft, Google, Keycloak, Authentik e GitHub; qualquer outro que fale OIDC também serve. O lumi não traz nenhum provedor ligado: cada servidor usa o seu próprio cadastro.</p>
<p>Antes, defina a <code>LUMI_SECRET_KEY</code> (<a href="/docs/configuracao">como no Compose</a>). Sem ela, o painel não salva o provedor e responde <code>409 secret_key_missing</code>.</p>
<ol>
  <li>No provedor, crie o aplicativo e copie o id e o segredo. O GitHub já pede um endereço de retorno: ponha o do seu lumi por enquanto.</li>
  <li>No painel, salve o provedor com esse id e esse segredo. Ele começa desligado, e o segredo não aparece de novo.</li>
  <li>Copie o endereço de retorno que o painel mostra e registre-o no provedor. Ele contém o id que o lumi acabou de criar: <code>https://&lt;api&gt;/api/auth/sso/&lt;id&gt;/callback</code>.</li>
  <li>Teste a conexão, ligue o provedor e entre com uma conta de teste.</li>
</ol>
<p>O teste de conexão mostra que o provedor responde. Ele não prova que o id e o segredo estão certos: isso só aparece no primeiro login. Depois, os botões “entrar com …” ficam na web e no Mac, com ícone próprio para Microsoft, Google e GitHub.</p>
<div class="callout"><span class="t">Microsoft</span>A configuração segue a documentação da Microsoft, mas ainda não foi testada com uma organização real do Entra ID. Entre com uma conta de teste antes de liberar para todos.</div>

<h3>Quem pode entrar</h3>
<ul>
  <li><strong>Pedidos de acesso:</strong> quem entra pelo provedor e não tem conta fica em <strong>Entrada → Pedidos de acesso</strong>. O admin cria a conta, liga a um usuário que já existe, bloqueia ou esquece o pedido. Funciona com o cadastro público fechado. Dá para desligar em cada provedor.</li>
  <li><strong>Ligar a uma conta que já existe</strong> pede a confirmação da pessoa, em até 7 dias, em Configurações → Contas → Logins externos.</li>
  <li><strong>Regras por domínio:</strong> em cada provedor, um domínio de e-mail pode criar a conta sozinho (e já pôr a pessoa em grupos), pedir aprovação ou bloquear. Os domínios sem regra seguem uma regra geral, que pede aprovação ou bloqueia. Vale o domínio exato, sem subdomínios.</li>
  <li><strong>Microsoft e domínios:</strong> informe os diretórios (tenants) aceitos. O domínio do nome de usuário só conta se o diretório estiver nessa lista e a pessoa não for convidada nele; senão, vale a regra geral. O diretório das contas pessoais da Microsoft é recusado.</li>
  <li><strong>Google e domínios:</strong> o domínio da empresa só conta se a conta pertencer ao Workspace dele. Uma conta pessoal criada com o e-mail da empresa não conta.</li>
  <li><strong>Nome de usuário:</strong> vem do que o provedor manda, só a parte antes do @. Se já existe, ganha <code>-2</code>, <code>-3</code>. Ao aprovar um pedido, o admin pode escolher outro. Depois ele não muda. Contas criadas por esse login antes da v0.5.0-rc3 podem mostrar o domínio no nome (<code>ana-example.com</code>): confira em Pessoas.</li>
  <li><strong>Grupos do provedor</strong> podem virar grupos do lumi. Nada que venha do provedor torna alguém admin.</li>
</ul>

<h3>Terminal e senha</h3>
<ul>
  <li><strong>Terminal:</strong> <code>lumi login --sso &lt;servidor&gt;</code> mostra um código e um endereço, e você aprova no navegador (<code>/#/dispositivo</code>) ou no app do Mac. A página nunca aprova sozinha; o clique é seu.</li>
  <li>O login por senha pode ficar só para admins ou ser desligado, mas só a partir de uma sessão de admin por SSO que funciona, para ninguém ficar trancado do lado de fora. No host, <code>lumi-server policy set password_login enabled</code> sempre o traz de volta.</li>
</ul>

<h2>Segundo fator (MFA)</h2>
<ul>
  <li><strong>TOTP</strong> (apps autenticadores) e 10 <strong>códigos de recuperação</strong> de uso único. Passkeys ainda não existem.</li>
  <li>Cadastre e remova o fator nas configurações da conta (web e Mac) ou com <code>lumi mfa</code> no terminal. O login pede o código, inclusive depois do SSO.</li>
  <li>Política <code>off</code>, <code>optional</code>, <code>required</code> ou <code>required_for_admins</code>. Quando o fator é exigido e falta, o login abre uma sessão só para cadastrá-lo, em vez de recusar.</li>
  <li>Ações sensíveis pedem a senha (e o fator) de novo. Perdeu o fator: códigos de recuperação, um admin zera, ou <code>lumi-server user mfa-reset</code> no host.</li>
</ul>

<h2>Pastas restritas</h2>
<ul>
  <li>Uma pasta cujas notas e anexos só uma lista de pessoas vê. Para os outros, elas não aparecem em lugar nenhum: listas, busca, links, contagens, auditoria ou federação. Uma nota escondida responde exatamente como uma nota que não existe.</li>
  <li>Os apps mostram um <strong>cadeado</strong> nas pastas restritas. Quando uma regra tira uma nota que você tem aberta, ela fecha com “sem acesso” e as cópias locais somem.</li>
  <li>Renomear uma pasta restrita leva a regra junto, numa operação só no servidor.</li>
</ul>
<div class="callout warning"><span class="t">Controle de acesso, não sigilo diante do operador</span>O servidor, o banco e os backups continuam com o texto. Sigilo diante de quem opera o servidor é papel dos livros selados, que ainda são um desenho (<a href="/docs/espelhos">Federação e publicação</a>).</div>

<h2>Retenção da auditoria e histórico de acesso</h2>
<ul>
  <li>Com organização, a retenção da auditoria fica na organização (365 dias sugeridos, de 30 a 3650); sem organização, vale o <code>LUMI_AUDIT_RETENTION_DAYS</code>.</li>
  <li>Nada é apagado se o operador não definir <code>LUMI_AUDIT_PRUNE=on</code>; aí a limpeza roda toda noite e deixa uma linha de resumo.</li>
  <li>O <strong>histórico de acesso</strong> responde “quem tinha acesso a este livro nesta data”, passando por concessões, grupos e mudanças na organização. A auditoria exporta em CSV ou NDJSON, sem conteúdo de notas.</li>
</ul>

<h2>Hospedar para uma organização</h2>
<p>O guia de deploy em <a href="https://github.com/ViniZap4/lumi/blob/main/deploy/README.md" rel="noopener"><code>deploy/README.md</code></a> cobre tudo; em resumo:</p>
<ol>
  <li>Defina <code>LUMI_SECRET_KEY</code> (base64 de 32 bytes aleatórios, por exemplo <code>openssl rand -base64 32</code>) ou <code>LUMI_SECRET_KEY_FILE</code>: ela sela as sementes TOTP e os segredos dos provedores. Sem ela, ninguém cadastra TOTP.</li>
  <li>Crie a organização no host com <code>lumi-server org create</code>.</li>
  <li>Cadastre cada provedor de identidade no painel. O callback usa a <code>LUMI_PUBLIC_BASE_URL</code>.</li>
  <li>Atrás de um proxy, liste-o em <code>LUMI_TRUSTED_PROXIES</code> para que os limites de taxa e a página de aprovação de dispositivo vejam o endereço real do cliente.</li>
  <li>Escolha a <code>LUMI_MFA_POLICY</code> e se liga o <code>LUMI_AUDIT_PRUNE</code>.</li>
</ol>
<p>O modelo completo, o modelo de ameaças e os vetores de conformidade estão em <a href="https://github.com/ViniZap4/lumi/blob/main/docs/SPEC-ENTERPRISE.md" rel="noopener"><code>docs/SPEC-ENTERPRISE.md</code></a>.</p>

<h2>Backends confiáveis e outros servidores</h2>
<ul>
  <li><strong>Troca de token:</strong> um backend seu que já autenticou a pessoa no mesmo provedor OIDC pode receber uma sessão curta do lumi em nome dela. Vem desligada; liga com <code>LUMI_TOKEN_EXCHANGE=on</code> e um cadastro feito pelo admin. Veja a <a href="/docs/api">API</a>.</li>
  <li><strong>Servidores confiáveis:</strong> grupos e pastas restritas podem valer entre servidores que confiam um no outro. Veja <a href="/docs/espelhos">Federação e publicação</a>.</li>
</ul>
