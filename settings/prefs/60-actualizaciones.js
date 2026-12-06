// Aegis · actualizaciones (ver docs/ACTUALIZACIONES.md). Los @…@ los sustituye aegis.py (generar_prefs) con
// branding/marca.json y upstream.json.

// Página de la versión y descarga manual si la automática falla (Acerca de, error de actualización y el «Actualizar»
// de versiones.sys.mjs sin actualizador): la portada de la web de Aegis (GitHub Pages), que lleva a la Microsoft
// Store. No las releases de GitHub: hoy Aegis solo se distribuye por la Tienda y …/releases/latest sale vacía
// (2026-12-04); la web sigue valiendo si vuelven las releases. Solo al pulsar el enlace (docs/CONEXIONES.md, «Web de
// Aegis, para descargar a mano»).
pref("app.update.url.manual", "@WEB@");
pref("app.update.url.details", "@WEB@");

// Descarga del MAR con la red del navegador, no con BITS (el servicio de transferencias de Windows, que Firefox usa
// de serie en Windows). Con BITS, la descarga la hace un servicio de Windows: sigue con Aegis cerrado, no pasa por la
// red de Aegis (ni por LOAD_ANONYMOUS del parche 0400-privacidad/0001, ni por un proxy que no sea el del sistema) y no
// la ve la auditoría de red (tools/auditar-red.py, que con su proxy hace que Firefox no use BITS).
// Sin BITS, una descarga a medias se reanuda en el siguiente arranque. Ver docs/ACTUALIZACIONES.md.
pref("app.update.BITS.enabled", false);

// Aviso de versiones nuevas (versiones.sys.mjs; docs/ACTUALIZACIONES.md, «Aviso de versiones nuevas»), igual en la
// build de GitHub y en la de la Microsoft Store. aegis.py pone los valores (generar_prefs):
// - la versión de esta build, «<Firefox>-<revisión>» de upstream.json, con la que se compara la publicada;
pref("aegis.version", "@VERSION_AEGIS@");
// - el tipo de esta versión (decisión del usuario, 2026-12-01): «estable» (cambios grandes) o «dev-fix» (arreglos);
//   el nombre que se ve es «Estable» o «Dev fix <revisión>» (novedades.sys.mjs, Acerca de). Solo una estable abre
//   las novedades al arrancar tras actualizar (aegis.novedades.abrir, 69-novedades.js).
pref("aegis.version.tipo", "@TIPO_AEGIS@");
// - el archivo estático con la última versión publicada de cada canal, en GitHub Pages del repositorio público
//   (branding/marca.json › publicacion › web). Una petición al día como mucho, solo con «Actualizaciones de Aegis»
//   permitido en about:conexiones; sin cookies ni ningún dato del equipo en la URL (docs/CONEXIONES.md);
pref("aegis.versiones.url", "@WEB@version.json");
// - el id de Aegis en la Microsoft Store, para abrir su ficha (ms-windows-store://pdp/?productid=…) desde el aviso.
pref("aegis.versiones.tienda_id", "@TIENDA_ID@");
