// Aegis · nueva pestaña limpia: sin patrocinados, sin noticias, sin tiempo y sin accesos puestos de serie.
// Nada de la nueva pestaña se conecta por su cuenta: ni anuncios, ni noticias, ni fondos, ni capturas de webs.

// Accesos y contenido patrocinados (Amazon, Temu, AliExpress…).
pref("browser.newtabpage.activity-stream.showSponsored", false);
pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
pref("browser.newtabpage.activity-stream.showSponsoredCheckboxes", false);
pref("browser.topsites.contile.enabled", false);
// Anuncios unificados (ads.mozilla.org): accesos y tarjetas. Sin patrocinados no se piden, pero se apagan por si
// una de las de arriba se enciende a mano.
pref("browser.newtabpage.activity-stream.unifiedAds.tiles.enabled", false);
pref("browser.newtabpage.activity-stream.unifiedAds.spocs.enabled", false);
// Sin accesos puestos de serie: solo los que el usuario visite o fije. Sin la lista de Remote Settings (que además
// los pondría), se usa default.sites, que está vacío. Con un perfil nuevo basta; ActivityStream respeta un valor
// de serie que ya exista (DefaultPrefs.init y _updateDynamicPrefs no lo pisan).
pref("browser.topsites.useRemoteSetting", false);
pref("browser.newtabpage.activity-stream.default.sites", "");
// Tampoco accesos de búsqueda fijados solos (@amazon, @google… según la región).
pref("browser.newtabpage.activity-stream.improvesearch.topSiteSearchShortcuts", false);
// Caché de arranque de about:home: es la página de inicio pintada al cerrar, que se sirve tal cual al abrir. Guardaba
// los accesos de serie de una sesión anterior y los seguía enseñando aunque ya no existieran (la página no se
// actualiza con el estado nuevo). Sin ella, about:home se pinta con el estado real en cada arranque.
pref("browser.startup.homepage.abouthome_cache.enabled", false);
// Sin capturas de las webs de los accesos: para un acceso sin icono, Firefox carga la web en segundo plano para
// sacarle una miniatura (una conexión que el usuario no ha pedido). Sin ella se usa el icono o la inicial.
pref("browser.pagethumbnails.capturing_disabled", true);
// Sin el logotipo y el nombre grandes encima del buscador (además, nueva-pestana.css los oculta en el diseño Nova).
pref("browser.newtabpage.activity-stream.logowordmark.alwaysVisible", false);

// Noticias recomendadas (antes Pocket).
pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);

// Fondos de pantalla: las miniaturas y los fondos se descargan del CDN de Mozilla al abrir «Personalizar». El fondo
// de Aegis es el de la interfaz (--aegis-bg).
pref("browser.newtabpage.activity-stream.newtabWallpapers.enabled", false);

// El tiempo: pide la ubicación y consulta un servicio externo.
pref("browser.newtabpage.activity-stream.showWeather", false);
pref("browser.newtabpage.activity-stream.system.showWeather", false);
pref("browser.newtabpage.activity-stream.widgets.weather.enabled", false);
pref("browser.newtabpage.activity-stream.widgets.system.weather.enabled", false);

// Widgets que cargan cosas de Mozilla o de terceros (sin fila en docs/CONEXIONES.md): los enmarcados (un <iframe> de
// una web de fuera: crucigrama, horóscopo, viajes, solitario y el del Wrexham AFC) y los que piden datos a un
// servicio (la foto del día y la bolsa). Crucigrama y foto del día van por mercado (marketGate de ActivityStream); los
// demás vienen apagados en Firefox 161, pero se fijan aquí por si un mercado o una versión los enciende. Sin su pref
// de sistema, ni se ofrecen en «Administrar widgets» ni se pueden poner. Se quedan los locales (Listas, Temporizador
// y Relojes), que no se conectan a nada.
pref("browser.newtabpage.activity-stream.widgets.system.crossword.enabled", false);
pref("browser.newtabpage.activity-stream.widgets.system.horoscopes.enabled", false);
pref("browser.newtabpage.activity-stream.widgets.system.travel.enabled", false);
pref("browser.newtabpage.activity-stream.widgets.system.solitaire.enabled", false);
pref("browser.newtabpage.activity-stream.widgets.system.wrexhamAFC.enabled", false);
pref("browser.newtabpage.activity-stream.widgets.system.pictureOfTheDay.enabled", false);
pref("browser.newtabpage.activity-stream.widgets.system.stocks.enabled", false);
// Búsquedas recientes (RecentSearchesFeed pide al buscador de serie las búsquedas en tendencia) y el de privacidad
// (mensajes de VPN de Mozilla): en Firefox 161 vienen apagados y solo los encendería Nimbus, que Aegis apaga; se
// fijan por lo mismo que los de arriba. En cada cambio de base: widgets nuevos de WidgetsRegistry.mjs enmarcados
// (framed) o con un feed que se conecte, a false aquí.
pref("browser.newtabpage.activity-stream.widgets.system.recentSearches.enabled", false);
pref("browser.newtabpage.activity-stream.widgets.system.privacy.enabled", false);
// Los locales (Listas, Temporizador y Relojes: se guardan en el perfil y no piden nada a ningún servicio), ofrecidos
// siempre. En Firefox 161 su pref de sistema va por mercado (marketGate de ActivityStream.sys.mjs) y, como firefox.js
// les pone una lista de regiones bloqueadas («PL», widgets.system.<widget>.region-block), sin región conocida da false
// hasta que llegue la región. Aegis no la pide nunca (browser.region.update.enabled en 30-red.js), así que no se
// ofrecían: «Administrar widgets» salía vacío. Con un valor de serie propio, ActivityStream no lo calcula
// (_updateDynamicPrefs reusa el que ya existe). Se ofrecen, pero cada uno sigue apagado hasta que el usuario lo pone
// (widgets.<widget>.enabled, de serie false con marketGate encendido).
pref("browser.newtabpage.activity-stream.widgets.system.lists.enabled", true);
pref("browser.newtabpage.activity-stream.widgets.system.focusTimer.enabled", true);
pref("browser.newtabpage.activity-stream.widgets.system.clocks.enabled", true);
// Aviso tras «Ocultar widgets» (HideWidgetsToast de Firefox: un moz-message-bar sin enlaces, sin «Saber más» ni
// opinión; no carga nada). Aegis le pone su texto y «Deshacer», que vuelve a encender los widgets que había
// (paginas/widgets.sys.mjs), y lo deja quieto: sin animación, como todo lo de los widgets.
pref("browser.newtabpage.activity-stream.widgets.hideAllToast.enabled", true);

// Ping «privado» de la nueva pestaña (Glean): con la telemetría apagada no sale, pero no se prepara.
pref("browser.newtabpage.activity-stream.telemetry.privatePing.enabled", false);

// Recomendaciones de extensiones y funciones (CFR).
pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);

// Barra de direcciones: sin sugerencias patrocinadas, de Mozilla ni de tendencias.
pref("browser.urlbar.quicksuggest.enabled", false);
pref("browser.urlbar.suggest.quicksuggest.sponsored", false);
pref("browser.urlbar.suggest.quicksuggest.nonsponsored", false);
pref("browser.urlbar.trending.featureGate", false);
pref("browser.urlbar.sponsoredTopSites", false);
