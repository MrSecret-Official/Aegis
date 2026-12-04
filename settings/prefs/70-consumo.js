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
