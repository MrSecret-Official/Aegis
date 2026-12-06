// Aegis · consumo: menos memoria y menos trabajo de fondo, sin quitar funciones ni cambiar lo que ve una web.
// Cada valor lleva su medida: out/pruebas/2026-12-01-consumo/ (Aegis 160.0.1.0 de la Tienda frente a Firefox 160.0
// oficial, perfil nuevo, sin ventana, prefs en user.js, 3 pasadas por configuración). Fission y el sandbox, intactos.
// Descartado tras medir: quitar la precarga de la pestaña nueva (tarda de 14 a ~100 ms en abrirse) y dejar 0 procesos
// preparados (una página con marcos de otros sitios tarda el doble).

// Procesos de web preparados de antemano (Fission): Firefox deja 3 «Preasignado» esperando sin hacer nada, cada uno
// con unos 9 MB en el Administrador de tareas (19 MB de memoria privada). Con 1 sigue habiendo uno listo para el
// siguiente sitio nuevo (Firefox lo repone al segundo): abrir una web de otro sitio (mediana 41 → 44 ms) o una página
// con 4 marcos de sitios distintos (251 → 258 ms) tarda lo mismo; con 0, esa página tardaba el doble. Dos procesos y
// unos 18 MB (38 MB de memoria privada) menos, con cualquier número de pestañas.
pref("dom.ipc.processPrelaunch.fission.number", 1);

// Guardar la sesión (sessionstore-backups/recovery.jsonlz4) como mucho cada 60 s mientras se navega, en vez de cada
// 15 s: cuatro veces menos escrituras a disco y menos trabajo en el proceso principal. Si Aegis se cerrara de golpe, se
// perdería como mucho el último minuto de navegación (las pestañas abiertas antes, no). Con el usuario inactivo
// Firefox ya guarda solo cada hora. Plan «Rápido y ligero», punto 10 (docs/PLANNING.md).
pref("browser.sessionstore.interval", 60000);

// Lo que sigue: trabajo de Firefox que en Aegis no sirve a nada visible. Medido en
// out/pruebas/2026-12-04-rendimiento-firefox/ (Aegis 161.0.3.0 de la Tienda frente a Firefox 161.0, mismo método): 19
// módulos menos en el proceso principal a los 20 s de arrancar (24 al cabo de 5 min), la nueva pestaña y Ajustes
// (Inicio, Sincronización, Privacidad) idénticos, captura a captura y texto a texto.

// Interacciones con las páginas: Firefox apunta en places.sqlite (moz_places_metadata) cuánto tiempo pasa el usuario
// en cada página, cuánto teclea y cuánto se desplaza, con un actor en cada pestaña. Solo lo leen las métricas de la
// barra de direcciones y la memoria de la ventana de IA, apagadas en Aegis. Sin esto, ni actor ni escrituras, y el
// historial guarda menos de lo que hace el usuario (el historial y los marcadores, igual). Con ella apagada, Firefox ya
// no hace caducar esos datos (PlacesExpiration se salta la tabla), así que Aegis borra una vez los que quedaran de
// antes (AegisArranque.sys.mjs, interaccionesBorradasUnaVez; marca aegis.places.interacciones_borradas).
pref("browser.places.interactions.enabled", false);

// Copia de seguridad de Firefox: su sección ya no sale (57-ajustes.js), pero el servicio se iniciaba al arrancar,
// vigilaba cookies, permisos y contraseñas, y a los 5 min de inactividad medía el tamaño del perfil para la telemetría.
// Ajustes lo inicia por su cuenta si lo necesita para decidir si enseña la sección (y sigue sin enseñarla).
pref("browser.backup.enabled", false);

// Fuentes de la nueva pestaña de funciones que Aegis tiene apagadas en 20-nueva-pestana.js: anuncios y su atribución,
// el tiempo, los fondos de Firefox, las noticias personalizadas y sus diseños. Cargaban sus módulos sin hacer nada.
// Los widgets (Ajustes › Inicio › Administrar widgets) siguen: sus fuentes no se tocan.
pref("browser.newtabpage.activity-stream.feeds.adsfeed", false);
pref("browser.newtabpage.activity-stream.feeds.newtabattributionfeed", false);
pref("browser.newtabpage.activity-stream.feeds.weatherfeed", false);
pref("browser.newtabpage.activity-stream.feeds.wallpaperfeed", false);
pref("browser.newtabpage.activity-stream.feeds.inferredpersonalizationfeed", false);
pref("browser.newtabpage.activity-stream.feeds.sectionslayoutfeed", false);
