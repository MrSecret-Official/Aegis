// Aegis · página de la ayuda de Firefox. Aegis abre esta página en lugar de support.mozilla.org con la dirección
// https://mrsecret-official.github.io/Aegis/ayuda/#<versión>/<sistema>/<idioma>/<tema> (app.support.baseURL y las demás
// prefs de ayuda, settings/prefs/50-interfaz.js). Lo que va tras «#» nunca sale del equipo: solo lo lee este script.
// Elige el idioma (el del navegador que viene en la dirección; si no, el del sistema; si no, en-US), dice qué tema es y
// prepara los dos botones: la ayuda de Firefox, reconstruida solo con piezas que pasan una lista blanca de caracteres
// (si algo no cuadra, la portada de su ayuda), y el correo de Aegis con el tema en el asunto. Sin cookies, sin
// almacenamiento, sin peticiones: solo cambia esta página.
"use strict";

(function () {
  const IDIOMAS = ["es-ES", "en-US", "pt-BR", "fr", "de", "it"];
  const PRINCIPAL = { es: "es-ES", en: "en-US", pt: "pt-BR", fr: "fr", de: "de", it: "it" };
  const SUMO = "https://support.mozilla.org/";
  const CORREO = "mrsecret_official@protonmail.com";
  // Versión de Firefox (160.0, 160.0.1, 161.0b2), sistema (WINNT), idioma (es-ES, fr), tema del redirector de la ayuda
  // (private-browsing-myths) o artículo (kb/…), y un ancla opcional dentro del artículo.
  const FORMA = new RegExp(
    "^(\\d{1,4}(?:\\.\\d{1,4}){0,3}(?:[ab]\\d{1,3})?)/([A-Za-z0-9_]{1,16})/([A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8}){0,2})/" +
      "((?:kb/)?[A-Za-z0-9_-]{0,100})(?:#([A-Za-z0-9_-]{1,100}))?$"
  );

  /** El idioma de la página para un código como «es-ES», «es-MX» o «pt»; null si no es uno de los seis. */
  function idiomaDe(codigo) {
    if (typeof codigo != "string" || !codigo) {
      return null;
    }
    const exacto = IDIOMAS.find(i => i.toLowerCase() == codigo.toLowerCase());
    return exacto || PRINCIPAL[codigo.split("-")[0].toLowerCase()] || null;
  }

  // El visor de PDF (PdfStreamConverter.sys.mjs) solo rellena %VERSION%, %OS% y %LOCALE% en las direcciones de su
  // ayuda: a esta página llegan tal cual. Entonces se ponen los del propio navegador (lo mismo que ya sabe la web de la
  // ayuda de Firefox cuando se abre); si algo no cuadra con FORMA, la portada.
  const SIN_RELLENAR = "%VERSION%/%OS%/%LOCALE%/";
  let hash = location.hash.slice(1);
  if (hash.startsWith(SIN_RELLENAR)) {
    const version = (/\bFirefox\/(\d{1,4}(?:\.\d{1,4}){0,3})/.exec(navigator.userAgent) || [])[1] || "";
    const plataforma = navigator.platform || "";
    const sistema = plataforma.startsWith("Win") ? "WINNT" : plataforma.startsWith("Mac") ? "Darwin" : "Linux";
    hash = version + "/" + sistema + "/" + (navigator.language || "en-US") + "/" + hash.slice(SIN_RELLENAR.length);
  }

  const partes = FORMA.exec(hash);
  const [, version, sistema, locale, tema, ancla] = partes || [];

  let destino = SUMO;
  if (tema && tema.startsWith("kb/")) {
    destino = SUMO + locale + "/" + tema;
  } else if (tema) {
    destino = SUMO + "1/firefox/" + version + "/" + sistema + "/" + locale + "/" + tema;
  }
  if (tema && ancla) {
    destino += "#" + ancla;
  }

  const candidatos = [locale, ...(navigator.languages || [navigator.language])];
  const idioma = candidatos.map(idiomaDe).find(Boolean) || "en-US";

  for (const bloque of document.querySelectorAll(".idioma")) {
    const elegido = bloque.dataset.idioma == idioma;
    bloque.hidden = !elegido;
    if (!elegido) {
      continue;
    }
    document.documentElement.lang = bloque.lang;
    document.title = bloque.dataset.titulo;
    const visible = tema ? tema.replace(/^kb\//, "") : "";
    const lineaTema = bloque.querySelector(".tema");
    if (visible) {
      lineaTema.querySelector("code").textContent = visible;
      lineaTema.hidden = false;
    }
    bloque.querySelector(".ayuda-firefox").href = destino;
    // fr separa los dos puntos con un espacio fino (data-separador).
    const asunto = bloque.dataset.asunto + (visible ? (bloque.dataset.separador || ": ") + visible : "");
    bloque.querySelector(".escribir").href = "mailto:" + CORREO + "?subject=" + encodeURIComponent(asunto);
  }
})();
