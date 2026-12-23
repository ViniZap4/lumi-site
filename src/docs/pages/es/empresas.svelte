<h1 id="doc-title" tabindex="-1">Organizaciones y acceso</h1>
<p class="lede">Una capa opcional para equipos y empresas: entrar con una cuenta que la persona ya tiene, segundo factor, grupos, tipos de libro, carpetas restringidas e historial de acceso.</p>

<div class="callout"><span class="t">Opcional</span>Un servidor sin organización, sin proveedor de identidad y sin reglas de carpeta funciona exactamente como antes: las mismas rutas, las mismas respuestas, ningún campo nuevo. SSO, MFA y el inicio de sesión por dispositivo de la terminal funcionan sin organización, una vez configurados.</div>

<h2>Organización y grupos</h2>
<ul>
  <li><strong>Una organización por servidor</strong>, creada en el host: <code>lumi-server org create --name … --slug … --owner &lt;usuario&gt;</code>. Cada cuenta existente pasa a ser <code>member</code>. Los roles de la organización son <code>owner</code>, <code>admin</code>, <code>member</code> y <code>guest</code>; no son roles de libro. Varias organizaciones en un mismo servidor están en desarrollo y todavía no se publicaron.</li>
  <li><strong>Los grupos se anidan hasta 5 niveles.</strong> Una concesión a un grupo alcanza a sus subgrupos. Roles en el grupo: <code>owner</code>, <code>maintainer</code>, <code>member</code>.</li>
  <li><strong>El rol efectivo</strong> es la unión de todas las fuentes (miembro directo, concesiones a grupos, la organización) y después los topes: archivado, libro de solo lectura, espejo, agente. No hay reglas de denegar, salvo las carpetas restringidas.</li>
</ul>

<h2>Tipos de libro</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Tipo</th><th>Para</th></tr></thead>
  <tbody>
    <tr><td><code>standard</code></td><td class="wrap">todos los libros que ya existen; el predeterminado</td></tr>
    <tr><td><code>personal</code></td><td class="wrap">solo el dueño: sin concesiones, invitaciones, federación ni publicación</td></tr>
    <tr><td><code>group</code></td><td class="wrap">el libro de un equipo, de un grupo</td></tr>
    <tr><td><code>org</code></td><td class="wrap">libros de toda la empresa, como un manual</td></tr>
  </tbody>
</table></div>
<p><strong>Los admins administran, no leen.</strong> Los admins de la organización y del servidor ven los libros personales solo como metadatos. Entrar por cuenta propia en un libro de grupo o de la organización queda en la auditoría y se avisa a los admins del libro.</p>

<h2>En las apps</h2>
<ul>
  <li><strong>Sello de acceso:</strong> el libro muestra tu nivel y de dónde viene (“vía grupo …”), y un sello de solo lectura cuando solo puedes leer.</li>
  <li>Los libros de grupo y de la organización aparecen agrupados en Home (el inicio); Personas muestra los grupos con acceso al libro.</li>
  <li>Cuando una nota pasa a una carpeta restringida que no ves, la app borra sus copias locales sin ofrecer exportarlas ni crear una copia de conflicto.</li>
</ul>

<h2>Entrar con Microsoft, Google, GitHub y otros</h2>
<p>Quien aloja el servidor registra los proveedores en el panel, en <strong>Sign-in → Identity providers</strong> (acceso → proveedores de identidad). Microsoft, Google, Keycloak, Authentik y GitHub tienen un punto de partida listo; cualquier otro que hable OIDC también sirve. lumi no trae ningún proveedor activado: cada servidor usa su propio registro.</p>
<p>Antes, define la <code>LUMI_SECRET_KEY</code> (<a href="/es/docs/configuracao">cómo, con Compose</a>). Sin ella, el panel no guarda el proveedor y responde <code>409 secret_key_missing</code>.</p>
<ol>
  <li>En el proveedor, crea la aplicación y copia el id y el secreto. GitHub ya pide una dirección de retorno: pon la de tu lumi por ahora.</li>
  <li>En el panel, guarda el proveedor con ese id y ese secreto. Empieza desactivado, y el secreto no se vuelve a mostrar.</li>
  <li>Copia la dirección de retorno que muestra el panel y regístrala en el proveedor. Contiene el id que lumi acaba de crear: <code>https://&lt;api&gt;/api/auth/sso/&lt;id&gt;/callback</code>.</li>
  <li>Prueba la conexión, activa el proveedor y entra con una cuenta de prueba.</li>
</ol>
<p>La prueba de conexión muestra que el proveedor responde. No prueba que el id y el secreto sean correctos: eso solo se ve en el primer inicio de sesión. Después, los botones “sign in with …” quedan en la web y en la Mac, con ícono propio para Microsoft, Google y GitHub.</p>
<div class="callout"><span class="t">Microsoft</span>La configuración sigue la documentación de Microsoft, pero todavía no se probó con una organización real de Entra ID. Entra con una cuenta de prueba antes de abrirlo a todos.</div>

<h3>Quién puede entrar</h3>
<ul>
  <li><strong>Solicitudes de acceso:</strong> quien entra con el proveedor y no tiene cuenta queda en <strong>Sign-in → Access requests</strong>. El admin crea la cuenta, la vincula a un usuario que ya existe, bloquea u olvida la solicitud. Funciona con el registro público cerrado. Se puede desactivar en cada proveedor.</li>
  <li><strong>Vincular a una cuenta que ya existe</strong> pide la confirmación de la persona, en un máximo de 7 días, en Settings → Accounts → External sign-ins.</li>
  <li><strong>Reglas por dominio:</strong> en cada proveedor, un dominio de correo puede crear la cuenta solo (y ya poner a la persona en grupos), pedir aprobación o bloquear. Los dominios sin regla siguen una regla general, que pide aprobación o bloquea. Vale el dominio exacto, sin subdominios.</li>
  <li><strong>Microsoft y dominios:</strong> indica los directorios (tenants) aceptados. El dominio del nombre de usuario solo cuenta si el directorio está en esa lista y la persona no es invitada en él; si no, vale la regla general. El directorio de las cuentas personales de Microsoft se rechaza.</li>
  <li><strong>Google y dominios:</strong> el dominio de la empresa solo cuenta si la cuenta pertenece a su Workspace. Una cuenta personal creada con el correo de la empresa no cuenta.</li>
  <li><strong>Nombre de usuario:</strong> viene de lo que envía el proveedor, solo la parte antes del @. Si ya existe, recibe <code>-2</code>, <code>-3</code>. Al aprobar una solicitud, el admin puede elegir otro. Después no cambia. Las cuentas creadas con este acceso antes de la v0.5.0-rc3 pueden mostrar el dominio en el nombre (<code>ana-example.com</code>): revísalas en People (personas).</li>
  <li><strong>Los grupos del proveedor</strong> pueden corresponder a grupos de lumi. Nada que venga del proveedor convierte a alguien en admin.</li>
</ul>

<h3>Terminal y contraseña</h3>
<ul>
  <li><strong>Terminal:</strong> <code>lumi login --sso &lt;servidor&gt;</code> muestra un código y una dirección, y apruebas en el navegador (<code>/#/dispositivo</code>) o en la app de Mac. La página nunca aprueba sola; el clic es tuyo.</li>
  <li>El inicio de sesión con contraseña puede quedar solo para admins o desactivarse, pero solo desde una sesión de admin por SSO que funcione, para que nadie quede afuera. En el host, <code>lumi-server policy set password_login enabled</code> siempre lo trae de vuelta.</li>
</ul>

<h2>Segundo factor (MFA)</h2>
<ul>
  <li><strong>TOTP</strong> (apps de autenticación) y 10 <strong>códigos de recuperación</strong> de un solo uso. Las passkeys todavía no existen.</li>
  <li>Registra y quita el factor en los ajustes de la cuenta (web y Mac) o con <code>lumi mfa</code> en la terminal. El inicio de sesión pide el código, también después del SSO.</li>
  <li>Política <code>off</code>, <code>optional</code>, <code>required</code> o <code>required_for_admins</code>. Cuando el factor es obligatorio y falta, el inicio abre una sesión solo para registrarlo, en lugar de rechazar.</li>
  <li>Las acciones sensibles piden la contraseña (y el factor) otra vez. ¿Perdiste el factor? Códigos de recuperación, un admin lo restablece, o <code>lumi-server user mfa-reset</code> en el host.</li>
</ul>

<h2>Carpetas restringidas</h2>
<ul>
  <li>Una carpeta cuyas notas y adjuntos solo ve una lista de personas. Para los demás no aparecen en ningún sitio: listas, búsqueda, enlaces, recuentos, auditoría ni federación. Una nota oculta responde exactamente como una nota que no existe.</li>
  <li>Las apps muestran un <strong>candado</strong> en las carpetas restringidas. Cuando una regla quita una nota que tienes abierta, se cierra con “sin acceso” y sus copias locales desaparecen.</li>
  <li>Renombrar una carpeta restringida lleva la regla consigo, en una sola operación en el servidor.</li>
</ul>
<div class="callout warning"><span class="t">Control de acceso, no secreto frente al operador</span>El servidor, la base de datos y las copias de seguridad siguen teniendo el texto. El secreto frente a quien opera el servidor es tarea de los libros sellados, que todavía son un diseño (<a href="/es/docs/espelhos">Federación y publicación</a>).</div>

<h2>Retención de la auditoría e historial de acceso</h2>
<ul>
  <li>Con organización, la retención de la auditoría se define en la organización (365 días sugeridos, de 30 a 3650); sin organización, sigue valiendo <code>LUMI_AUDIT_RETENTION_DAYS</code>.</li>
  <li>No se borra nada si el operador no define <code>LUMI_AUDIT_PRUNE=on</code>; entonces la limpieza corre cada noche y deja una fila de resumen.</li>
  <li>El <strong>historial de acceso</strong> responde “quién tenía acceso a este libro en esta fecha”, a través de concesiones, grupos y cambios en la organización. La auditoría se exporta en CSV o NDJSON, sin contenido de notas.</li>
</ul>

<h2>Alojar para una organización</h2>
<p>La guía de despliegue en <a href="https://github.com/ViniZap4/lumi/blob/main/deploy/README.md" rel="noopener"><code>deploy/README.md</code></a> cubre todo (en portugués); en resumen:</p>
<ol>
  <li>Define <code>LUMI_SECRET_KEY</code> (base64 de 32 bytes aleatorios, por ejemplo <code>openssl rand -base64 32</code>) o <code>LUMI_SECRET_KEY_FILE</code>: sella las semillas TOTP y los secretos de los proveedores. Sin ella, nadie puede registrar TOTP.</li>
  <li>Crea la organización en el host con <code>lumi-server org create</code>.</li>
  <li>Registra cada proveedor de identidad en el panel. El callback usa la <code>LUMI_PUBLIC_BASE_URL</code>.</li>
  <li>Detrás de un proxy, inclúyelo en <code>LUMI_TRUSTED_PROXIES</code> para que los límites de frecuencia y la página de aprobación de dispositivos vean la dirección real del cliente.</li>
  <li>Elige la <code>LUMI_MFA_POLICY</code> y si activas <code>LUMI_AUDIT_PRUNE</code>.</li>
</ol>
<p>El modelo completo, el modelo de amenazas y los vectores de conformidad están en <a href="https://github.com/ViniZap4/lumi/blob/main/docs/SPEC-ENTERPRISE.md" rel="noopener"><code>docs/SPEC-ENTERPRISE.md</code></a>.</p>

<h2>Backends de confianza y otros servidores</h2>
<ul>
  <li><strong>Intercambio de token:</strong> un backend tuyo que ya autenticó a la persona en el mismo proveedor OIDC puede recibir una sesión corta de lumi en su nombre. Viene desactivado; se activa con <code>LUMI_TOKEN_EXCHANGE=on</code> y un registro hecho por el admin. Mira la <a href="/es/docs/api">API</a>.</li>
  <li><strong>Servidores de confianza:</strong> los grupos y las carpetas restringidas pueden valer entre servidores que confían uno en el otro. Mira <a href="/es/docs/espelhos">Federación y publicación</a>.</li>
</ul>
