// Aegis · herramientas de desarrollo como en Firefox oficial. Aegis no se compila como «MOZILLA_OFFICIAL» (es de
// Mozilla), y entonces Firefox deja encendido de serie lo de sus desarrolladores: la depuración del propio navegador, la
// remota y los mensajes internos en la salida del programa. Con ellas encendidas, un programa del equipo puede abrir
// Aegis con --start-debugger-server y manejarlo por dentro. verificar.py (seguridad) comprueba que siguen en false; las
// herramientas para páginas web (F12) no cambian.
pref("devtools.chrome.enabled", false);
pref("devtools.debugger.remote-enabled", false);
pref("browser.dom.window.dump.enabled", false);
pref("devtools.console.stdout.chrome", false);
pref("devtools.aboutdebugging.local-tab-debugging", false);
pref("devtools.aboutdebugging.showHiddenAddons", false);
pref("devtools.command-button-experimental-prefs.enabled", false);
pref("devtools.performance.aboutprofiling.has-developer-options", false);
