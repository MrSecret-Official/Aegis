// Aegis · Tor (overlay/browser/components/aegis/tor/): «Aegis anónimo», antes «Nueva ventana privada con Tor» (menú ☰
// y Ctrl+Mayús.+U), en una instancia aparte de Aegis con su propio perfil. tor no viene con el navegador: se descarga
// aparte, solo si el usuario lo pide (Ajustes › Privacidad › Tor), con la versión y el sha256 fijados en tor/tor.json.

// ¿Es esta la instancia con Tor (Aegis anónimo)? Solo es true en su perfil de usar y tirar, cuyo user.js lo pone junto
// con el resto de sus protecciones (tor/anonimo.sys.mjs). En el Aegis normal, false: no hace nada de red.
pref("aegis.tor.instancia", false);

// Puentes para cuando la red bloquea Tor: "" (ninguno), "obfs4" o "snowflake", tal como vienen en pt_config.json del
// paquete. Se pasa a la instancia al abrirla.
pref("aegis.tor.puentes", "");

// Las direcciones .onion (RFC 7686) nunca al DNS: es el valor de Firefox, fijado aquí por si cambiara. En el Aegis
// normal, además, ninguna petición a una .onion sale (tor/tor.sys.mjs, guardaOnion); en Aegis anónimo las resuelve tor
// por el SOCKS, sin DNS local (network.dns.disabled).
pref("network.dns.blockDotOnion", true);
