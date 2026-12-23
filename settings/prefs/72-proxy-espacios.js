// Aegis · proxy por espacio (versión Plus; overlay/browser/components/aegis/proxy/router.sys.mjs; docs/PRIVACIDAD.md,
// «Proxy por espacio»). Apagado de serie: sin perfiles, Aegis no registra el filtro de red ni abre nada.

// Los contenedores con proxy, como «,3,5,» («*»: todos, mientras los perfiles no se puedan leer). La pone
// router.sys.mjs; la lee también el parche de WebRTC
// (0700-tor-proxy/0001) en los procesos de las webs, para que WebRTC solo vaya por el proxy en esos contenedores. Tiene
// que tener valor de serie: Firefox no manda a esos procesos una pref de texto que no lo tenga (Preferences.cpp,
// ShouldSanitizePreference), y sin ella WebRTC no sabría que el contenedor tiene proxy.
pref("aegis.proxy.contenedores", "");
// aegis.proxy.espacios (sin valor de serie a propósito: así Firefox no la copia a los procesos de las webs): los
// perfiles por contenedor, en JSON: tipo (socks, http, https o tor), servidor, puerto y usuario. La contraseña va
// cifrada con la clave de los inicios de sesión (SDR: key4.db y la contraseña principal), nunca en claro.
