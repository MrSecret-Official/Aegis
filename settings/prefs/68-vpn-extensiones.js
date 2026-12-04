// Aegis · VPN y proxies de extensiones (overlay/browser/components/aegis/vpn-extensiones.sys.mjs; Ajustes › Privacidad ›
// «VPN de extensiones»; docs/PRIVACIDAD.md).

// ¿Pueden las extensiones con el permiso «proxy» llevar el tráfico del navegador (proxy.onRequest y proxy.settings)?
// Apagado de serie: una extensión maliciosa o comprometida podría desviar y ver todo lo que se navega, también las
// peticiones del propio navegador (actualizaciones, listas de Escudos). Encenderlo pasa por un aviso que dice lo que
// supone. En la instancia con Tor no cuenta nunca: allí ninguna extensión puede (y el filtro de Tor va el último).
pref("aegis.vpn_extensiones", false);
