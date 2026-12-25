// Aegis · interfaz limpia: sin promociones de Mozilla, sin IA y sin cuenta de Mozilla.

// VPN de Mozilla (botón de la barra y promociones).
pref("browser.ipProtection.enabled", false);
pref("browser.vpn_promo.enabled", false);

// Funciones de IA: chat en la barra lateral, vista previa de enlaces con IA y grupos de pestañas «inteligentes».
pref("browser.ml.enable", false);
pref("browser.ml.chat.enabled", false);
pref("browser.ml.linkPreview.enabled", false);
pref("browser.tabs.groups.smart.enabled", false);
// Extractor de páginas de la IA para YouTube (Firefox 158) y Google Docs (Firefox 162, que además pide al servidor la
// versión HTML del documento): sin IA no sirve de nada; apagado por higiene.
pref("browser.pageextractor.youtube.enabled", false);
pref("browser.pageextractor.googledocs.enabled", false);

// Cuenta de Mozilla y Sync: ocultos (Aegis sincroniza en la nube del usuario, más adelante).
pref("identity.fxaccounts.enabled", false);

// Recomendaciones y promociones en Complementos y en Ajustes («Más de Mozilla»).
pref("browser.discovery.enabled", false);
pref("extensions.getAddons.showPane", false);
pref("extensions.htmlaboutaddons.recommendations.enabled", false);
pref("browser.preferences.moreFromMozilla", false);

// Bienvenida de Firefox: Aegis tendrá la suya.
pref("browser.aboutwelcome.enabled", false);

// Sin el botón «Importar marcadores…» fijo en la barra de marcadores.
pref("browser.bookmarks.addedImportButton", true);

// Sin la barra «¿Abrir las pestañas anteriores?» al arrancar: -1 la apaga (SessionWindowUI solo la muestra con 0–1).
// Restaurar la sesión sigue en el menú Historial.
pref("browser.startup.couldRestoreSession.count", -1);

// Panel de marcadores nuevo de la barra lateral (el que Aegis completa como el de Chrome o Brave: cabecera, orden,
// «Nueva carpeta» y «Añadir pestaña actual»). En Release viene apagado; sin él sale el panel XUL antiguo.
pref("sidebar.updatedBookmarks.enabled", true);

// Icono de la app en Windows (Ajustes › Apariencia, icono.sys.mjs): «casco», el del ejecutable, o los alternativos
// «fantasma» y «uroboros». Las ventanas privadas llevan siempre el casco con una franja más.
pref("aegis.icono", "casco");

// El selector de iconos de Firefox (Ajustes › Apariencia › Icono del navegador) solo ofrece logotipos de Firefox, que
// es marca registrada, y pisaría el icono de Aegis. Apagado, CustomIconManager vuelve al icono de serie si había otro.
pref("browser.shell.customIcon.enabled", false);

// Lista de saltos de la barra de tareas (clic derecho en el icono): sin «Frecuentes», que enseñaba en la barra de
// Windows las webs que más visitas (privacidad); se quedan las tareas (nueva pestaña, ventana, ventana privada).
pref("browser.taskbar.lists.frequent.enabled", false);
pref("browser.taskbar.lists.recent.enabled", false);

// Ventanas privadas con el tema de Aegis, no con el tema violeta de Firefox. Se distinguen por el casco con una franja
// más en la cúpula (icono de la ventana y el indicador de la barra de pestañas).
pref("browser.theme.dark-private-windows", false);

// Herramientas de la barra lateral de serie: Historial y Marcadores (y Pestañas abiertas si se activa). Sin
// «Pestañas de otros dispositivos», que es Firefox Sync (Aegis no lo usa; barra-lateral.sys.mjs la oculta también en
// los perfiles que ya la tenían), ni el chat de IA. Firefox solo pone su lista de serie si esta pref está vacía.
pref("sidebar.main.tools", "history,bookmarks,opentabs");

// Barra de marcadores vacía: con «Ahora no» junto a su aviso (barra-lateral.sys.mjs) pasa a true y la barra no se
// muestra mientras no tenga marcadores; vuelve sola con el primero.
pref("aegis.marcadores.aviso_oculto", false);

// Sin el fondo Mica de Windows 11: el «Cristal» de DISENO aún no se ofrece. Va junto con
// widget.windows.windowsappsdk.enabled = false (10-telemetria.js): Firefox necesita el Windows App SDK para ocultar los
// botones de la ventana que Windows dibuja con Mica; si algún día se ofrece Mica, hay que volver a encender el SDK.
pref("widget.windows.mica", false);

// Restos de Firefox (decisión del usuario, 2026-10-19: de Firefox, solo lo imprescindible).
// Páginas de error (red, certificado, Solo HTTPS, reinicio necesario): sin la ilustración del zorro «Kit» de Firefox.
// La lee net-error-card.mjs y la hoja de about:restartrequired (firefox.js la pone en true).
pref("browser.netError.illustration.enabled", false);
// Barra de direcciones: sin las etiquetas de grupo encima de los resultados («Firefox Suggest» sobre el historial y los
// marcadores). Firefox no permite quitar solo esa: la pref apaga todas (también «Sugerencias de <buscador>» y
// «Búsquedas recientes»), y los resultados siguen igual (UrlbarView.mjs, #rowLabel).
pref("browser.urlbar.groupLabels.enabled", false);
// Ajustes › Idioma: los Ajustes nuevos piden a addons.mozilla.org la lista de paquetes de idioma solo con abrir el
// panel (languages.mjs, BrowserLanguageRemoteLocalesSetting), y abrir un panel no es pedir una conexión (principio 1).
// Apagada, no se pide nada y el selector solo ofrece los seis idiomas que trae la build (multi-idioma). Aegis no
// descarga idiomas: los paquetes de addons.mozilla.org traen la marca de Firefox (decisión del usuario, 2026-10-20).
pref("intl.multilingual.downloadEnabled", false);
// Barra lateral › Historial (y Firefox View): sin la tarjeta «¿Te falta algo? Importa el historial de otro navegador»,
// con el zorro de Firefox, que sale los 8 primeros días de un perfil nuevo (HistoryController.sys.mjs,
// shouldShowImportBanner; es la misma pref para las dos). Importar sigue en Ajustes › General y en Contraseñas.
// (Restos de Firefox, 2026-12-01.)
pref("browser.tabs.firefox-view.importHistory.dismissed", true);
// Pestañas verticales (Workflow, de serie): sin la tarjeta «Arrastra aquí las pestañas importantes», con el logotipo de
// Firefox y su zorro entre los iconos de ejemplo (sidebar-pins-promo.mjs). Hoy no sale porque Firefox la esconde con
// Nova «temporalmente» (bug 2052309); así no vuelve cuando la recupere.
pref("sidebar.verticalTabs.dragToPinPromo.dismissed", true);

// La ayuda de Firefox, con aviso (decisión del usuario, 2026-12-01). Cada «Más información» y cada enlace de ayuda de
// Firefox se forma con esta base y un tema (moz-support-link, openHelpLink, RPMGetFormatURLPref… : base + «tema»). En
// vez de ir directo a support.mozilla.org, abre la página de ayuda de Aegis en su web (web/ayuda/, GitHub Pages): dice
// que esa ayuda es de Firefox, una marca aparte en cuyo código se basa Aegis, y ofrece abrirla o escribir a Aegis. Todo
// lo que sigue a «#» (versión, sistema, idioma y tema) no sale del equipo: lo lee la página en el navegador. Solo al
// pulsar un enlace (docs/CONEXIONES.md, «Ayuda de Firefox»). Firefox: https://support.mozilla.org/1/firefox/%VERSION%/
// %OS%/%LOCALE%/ (firefox.js).
pref("app.support.baseURL", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/");
// Las direcciones de ayuda que Firefox escribe enteras en una pref, a la misma página con su tema. Las de
// about:protections (Aegis lleva a los Escudos), Firefox Relay y enviar pestañas (apagados) no se ven hoy; van por si
// acaso. La del permiso de red local es un artículo («kb/…», no un tema): la página la abre tal cual.
pref("browser.contentblocking.report.lockwise.how_it_works.url", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/password-manager-report");
pref("browser.contentblocking.report.social.url", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/social-media-tracking-report");
pref("browser.contentblocking.report.cookie.url", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/cross-site-tracking-report");
pref("browser.contentblocking.report.tracker.url", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/tracking-content-report");
pref("browser.contentblocking.report.fingerprinter.url", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/fingerprinters-report");
pref("browser.contentblocking.report.cryptominer.url", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/cryptominers-report");
pref("identity.sendtabpromo.url", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/send-tab");
pref("identity.sendtab.deviceissues.url", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/send-tab#w_i-dont-see-my-device-listed");
pref("signon.firefoxRelay.learn_more_url", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/firefox-relay-integration");
pref("app.normandy.shieldLearnMoreUrl", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/shield");
pref("browser.lna.warning.infoURL", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/kb/control-personal-device-local-network-permissions-firefox");
// Las dos del visor de PDF (PdfJsDefaultPrefs.js, defaults/pref: se leen antes que estas y ganan las de Aegis). El
// visor solo rellena los marcadores en las de support.mozilla.org (PdfStreamConverter.sys.mjs): aquí llegan tal cual
// y los pone web/ayuda/ayuda.js con los del navegador.
pref("pdfjs.altTextLearnMoreUrl", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/pdf-alt-text");
pref("pdfjs.commentLearnMoreUrl", "https://mrsecret-official.github.io/Aegis/ayuda/#%VERSION%/%OS%/%LOCALE%/kb/view-pdf-files-firefox-or-choose-another-viewer#w_add-a-comment-to-a-pdf");

// Idioma de la interfaz: vacío = el de Windows (LocaleService::GetRequestedLocales, «Case 3»), negociado con los seis
// que trae la build (en-US, es-ES, pt-BR, fr, de, it; un Windows en es-MX usa es-ES). Sin esta pref, el zip y lo que
// instala Aegis Setup usarían en-US (la de serie de una build sin identidad de paquete); el paquete de la Tienda ya la
// pone igual en su distribution.ini. Ajustes › Idioma la cambia como siempre (requestedLocales).
pref("intl.locale.requested", "");

// Imagen en imagen: el botón que sale al pasar el ratón por un vídeo, solo con su icono. Sin esta pref, Firefox enseña
// la primera vez (durante 28 días o hasta usarlo) «Separar este vídeo» con una explicación juguetona, de usted, en una
// caja con borde turquesa que no es de Aegis. Firefox la pone en true en cuanto se usa imagen en imagen, así que es
// lo que ya ve cualquier Firefox que lo ha usado: no da huella. El botón vive en el proceso de la web, con hojas de
// chrome://global/skin/ que Aegis no cambia (una web podría cargarlas y comparar). Con la pref en true tampoco se
// apunta la fecha en que se vio el botón (…video-toggle.first-seen-secs). Imagen en imagen sigue en el botón, en el
// menú contextual del vídeo y en la barra de direcciones.
pref("media.videocontrols.picture-in-picture.video-toggle.has-used", true);

// Modo Workflow y sus espacios (modos.sys.mjs, espacios.sys.mjs; docs/PLAN.md, «Dos modos»). Los valores de serie, aquí
// y no solo en el código (GUIA, «Reglas al cambiar cosas»). El modo (aegis.modo) no tiene valor de serie: en un perfil
// de antes de los espacios sale de la orientación de las pestañas (AegisModos.inicio).
// Orientación de las pestañas en Workflow: vertical de serie; Ajustes › Disposición del navegador, el tutorial y la
// acción «> pestañas» la cambian sin salir de Workflow.
pref("aegis.workflow.vertical", true);
// Cómo son los espacios: «juntos» (de serie: solo ordenan las pestañas, las webs ven las mismas cookies en todos) o
// «separados» (cada espacio es un contenedor). Se elige en la bienvenida y en Ajustes › Pestañas y navegación › Modo.
pref("aegis.workflow.datos", "juntos");
// Los espacios de «juntos» ([{id, nombre, icono, color?}] en JSON; vacío = solo «Principal», e1; sin color = el texto
// normal) y el número del siguiente, que solo crece para no volver a dar el id de un espacio quitado.
// aegis.workflow.espacios no lleva valor de serie a propósito: guarda los nombres que pone el usuario, y Gecko solo deja
// de mandar a los procesos de las webs las prefs de texto sin valor de serie. Vale para toda pref con datos suyos
// (verificar.py, seguridad).
pref("aegis.workflow.siguiente", 2);
