<h1 id="doc-title" tabindex="-1">Organizaciones y acceso</h1>
<p class="lede">Una capa opcional para equipos y empresas: una organización por servidor, grupos anidados, tipos de libro, inicio de sesión único (SSO), segundo factor, carpetas restringidas e historial de acceso. Todo es opcional.</p>

<div class="callout"><span class="t">Opcional</span>Un servidor sin organización, sin proveedor de identidad y sin reglas de carpeta funciona exactamente como antes: las mismas rutas, las mismas respuestas, ningún campo nuevo. SSO, MFA y el inicio de sesión por dispositivo de la terminal funcionan sin organización, una vez configurados.</div>

<h2>Organización y grupos</h2>
<ul>
  <li><strong>Una organización por servidor</strong>, creada en el host: <code>lumi-server org create --name … --slug … --owner &lt;usuario&gt;</code>. Cada cuenta existente pasa a ser <code>member</code>. Los roles de la organización son <code>owner</code>, <code>admin</code>, <code>member</code> y <code>guest</code>; no son roles de libro.</li>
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
  <li>Los libros de grupo y de la organización aparecen agrupados en Início (el inicio); Personas muestra los grupos con acceso al libro.</li>
  <li>Perder el acceso es seguro: la app borra las copias locales sin ofrecer exportación, y solo crea la copia de conflicto sin conexión cuando la nota se borró de verdad.</li>
</ul>

<h2>Inicio de sesión único (SSO)</h2>
<ul>
  <li><strong>OIDC</strong> (code + PKCE), para proveedores como Entra ID, Google, Keycloak y Authentik, más un adaptador para <strong>GitHub</strong>. Varios proveedores por servidor, configurados por los admins del servidor a través de la API de admin.</li>
  <li>Las cuentas se vinculan por el <code>(issuer, sub)</code> del proveedor. Vincular por correo exige un correo verificado, un dominio permitido y la contraseña de la cuenta local. Las claims nunca hacen admin a nadie.</li>
  <li>La web y el Mac solo muestran los botones “entrar con …” cuando el servidor tiene un proveedor.</li>
  <li><strong>Terminal:</strong> <code>lumi login --sso &lt;servidor&gt;</code> usa el inicio por dispositivo de lumi: la terminal muestra un código y una dirección, y lo apruebas en el navegador (<code>/#/dispositivo</code>). La página nunca aprueba sola; el clic es tuyo.</li>
  <li>El inicio con contraseña puede quedar solo para admins o desactivarse, pero solo desde una sesión de admin por SSO que funcione, para que nadie quede fuera. En el host, <code>lumi-server policy set password_login enabled</code> siempre lo devuelve.</li>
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
<div class="callout warning"><span class="t">Control de acceso, no secreto frente al operador</span>El servidor, la base de datos y las copias de seguridad siguen teniendo el texto. El secreto frente a quien opera el servidor es tarea de los libros sellados, que todavía son un diseño (<a href="/es/docs/espelhos">Espejos y publicación</a>).</div>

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
  <li>Registra cada proveedor de identidad con el callback <code>https://&lt;api&gt;/api/auth/sso/&lt;id&gt;/callback</code>.</li>
  <li>Detrás de un proxy, inclúyelo en <code>LUMI_TRUSTED_PROXIES</code> para que los límites de frecuencia y la página de aprobación de dispositivos vean la dirección real del cliente.</li>
  <li>Elige la <code>LUMI_MFA_POLICY</code> y si activas <code>LUMI_AUDIT_PRUNE</code>.</li>
</ol>
<p>El modelo completo, el modelo de amenazas y los vectores de conformidad están en <a href="https://github.com/ViniZap4/lumi/blob/main/docs/SPEC-ENTERPRISE.md" rel="noopener"><code>docs/SPEC-ENTERPRISE.md</code></a>.</p>

<div class="callout soon"><span class="t">Planificado, aún no publicado</span>El intercambio de tokens para backends de confianza y la federación v2 (confianza entre servidores por organización, grupos entre servidores) son los próximos pasos, previstos para la v0.5.0. Hasta entonces, las notas restringidas nunca viajan por un vínculo de federación.</div>
