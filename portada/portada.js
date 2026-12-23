// © 2026 Secret Studios. Todos los derechos reservados.
// Aegis · portada. Todo ocurre en la página: no pide nada a ningún servidor ni guarda nada.
"use strict";
const $ = id => document.getElementById(id);
const IDIOMA = document.documentElement.lang;
const CAPTURAS = new URL(`${IDIOMA}/`, document.currentScript.src);
const T = {
  es: {
    escudos: "15 anuncios y rastreadores bloqueados en esta página", bajados: "Escudos bajados: vuelven los anuncios",
    ninguna: "Nada permitido. Aegis no se conecta a nada por su cuenta.", una: "Una permitida. El resto sigue cerrado.",
    todas: "Todas permitidas. Puedes cerrar cualquiera cuando quieras.", varias: n => `${n} permitidas. El resto sigue cerrado.`,
    cortar: "Cortar el proxy", recuperar: "Recuperar el proxy", proxy: "Tu proxy", sinRed: "Sin red. Tu IP no sale.",
    sinCifrado: "Este navegador no deja cifrar aquí.",
    enfasis: ["Monocromo", "Frambuesa", "Coral", "Ámbar", "Musgo", "Salvia", "Laguna", "Hielo", "Cobalto", "Lavanda", "Ciruela", "Malva", "Piedra", "Pizarra"],
  },
  en: {
    escudos: "15 ads and trackers blocked on this page", bajados: "Shields down: the ads are back",
    ninguna: "Nothing allowed. Aegis doesn’t connect to anything on its own.", una: "One allowed. The rest stay off.",
    todas: "All allowed. You can turn any of them off whenever you like.", varias: n => `${n} allowed. The rest stay off.`,
    cortar: "Take the proxy down", recuperar: "Bring the proxy back", proxy: "Your proxy", sinRed: "No network. Your IP doesn’t get out.",
    sinCifrado: "This browser can’t encrypt here.",
    enfasis: ["Monochrome", "Raspberry", "Coral", "Amber", "Moss", "Sage", "Lagoon", "Ice", "Cobalt", "Lavender", "Plum", "Mauve", "Stone", "Slate"],
  },
}[IDIOMA];
const quieto = matchMedia("(prefers-reduced-motion: reduce)");
const claro = matchMedia("(prefers-color-scheme: light)");

/* ── El casco: el icono de Aegis en una trama de puntos. La flecha llega, se parte y queda como en el icono. ── */
const CASCO = new Path2D("M0 0H125C390 10 575 180 588 400C450 245 215 150 0 151ZM0 181C240 215 430 320 588 467V834L200 1225L213 641L483 566V492H101V841L0 946ZM298 713V1046L333 1010V700Z");
const COLA = [[660, 615], [859, 425], [855, 284], [1065, 85], [1065, 217], [939, 365], [955, 372], [1087, 229], [1252, 208], [1055, 418], [929, 447], [771, 620], [895, 735], [855, 767]];
const PUNTA = [[674, 695], [926, 874], [997, 806], [1136, 1157], [768, 1001], [835, 939]];
const lienzo = $("casco"), g = lienzo.getContext("2d");
const trama = document.createElement("canvas"), t = trama.getContext("2d", { willReadFrequently: true });
const DURA = 1900, GOLPE = .52;
let W, H, celda, cols, filas, escala, ox, oy, luz = null, inicio = 0, cuadro = 0;

function poligono(puntos) {
  t.beginPath();
  for (const [x, y] of puntos) t.lineTo(x, y);
  t.closePath();
  t.fill();
}
const frena = x => 1 - (1 - x) ** 3;

function dibujar(p) {
  // Escena en vectores, a un píxel por punto: rojo, el casco; verde, la flecha.
  t.setTransform(1, 0, 0, 1, 0, 0);
  t.clearRect(0, 0, cols, filas);
  const base = () => t.setTransform(escala / celda, 0, 0, escala / celda, ox / celda, oy / celda);
  base();
  t.fillStyle = "#f00";
  t.fill(CASCO, "evenodd");
  t.fillStyle = "#0f0";
  if (p < GOLPE) {
    const lejos = (1 - p / GOLPE) * 1500 + 330;
    t.translate(lejos, -lejos * .955);
    poligono(COLA.slice(0, 12));
    t.translate(660, 640);
    t.rotate(Math.PI / 2);
    t.translate(-735, -790);
    poligono(PUNTA);
  } else {
    const q = frena((p - GOLPE) / (1 - GOLPE)), r = 1 - q;
    t.translate(330 * r, -315 * r);
    poligono(q > .15 ? COLA : COLA.slice(0, 12));
    base();
    t.translate(800 + 190 * r, 860 - 535 * r);
    t.rotate(Math.PI / 2 * r);
    t.translate(-800, -860);
    poligono(PUNTA);
  }
  const datos = t.getImageData(0, 0, cols, filas).data;
  const estilo = getComputedStyle(lienzo);
  const golpe = p > GOLPE && p < 1 ? 1 - (p - GOLPE) / (1 - GOLPE) : 0;
  const lx = luz ? luz[0] : ox + 640 * escala, ly = luz ? luz[1] : oy + 230 * escala;
  const alcance = 780 * escala;
  g.clearRect(0, 0, W, H);
  for (const [canal, color] of [[0, "--text"], [1, "--accent"]]) {
    g.fillStyle = estilo.getPropertyValue(color);
    g.beginPath();
    for (let f = 0; f < filas; f++) {
      for (let c = 0; c < cols; c++) {
        const i = (f * cols + c) * 4, tinta = datos[i + canal] / 255 * datos[i + 3] / 255;
        if (tinta < .12) continue;
        const x = (c + .5) * celda, y = (f + .5) * celda;
        const brillo = Math.max(0, 1 - Math.hypot(x - lx, y - ly) / alcance);
        const lado = celda * tinta * (canal ? .5 + .3 * brillo : Math.min(.94, .24 + .7 * brillo + .3 * golpe));
        g.rect(x - lado / 2, y - lado / 2, lado, lado);
      }
    }
    g.fill();
  }
}
function paso(ahora) {
  cuadro = 0;
  const p = quieto.matches ? 1 : Math.min(1, (ahora - inicio) / DURA);
  dibujar(p);
  if (p < 1) pedir();
}
const pedir = () => { cuadro ||= requestAnimationFrame(paso); };

function medir() {
  const caja = lienzo.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
  if (!caja.width) return;
  [W, H] = [caja.width, caja.height];
  lienzo.width = W * dpr; lienzo.height = H * dpr;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const movil = innerWidth <= 760;
  const lado = movil ? Math.min(W - 40, H - 24) : Math.min(H - 150, W * .47);
  escala = lado / 1254;
  celda = Math.max(4.5, lado / 82);
  ox = movil ? (W - lado) / 2 : Math.min(W - lado - 32, W / 2 + 620 - lado);
  oy = movil ? 12 : 76 + (H - 76 - lado) / 2 - 16;
  cols = trama.width = Math.ceil(W / celda);
  filas = trama.height = Math.ceil(H / celda);
  pedir();
}
new ResizeObserver(medir).observe(lienzo);
inicio = performance.now() + 250;
claro.addEventListener("change", pedir);
const zona = document.querySelector(".inicio");
zona.addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return;
  const caja = lienzo.getBoundingClientRect();
  luz = [e.clientX - caja.left, e.clientY - caja.top];
  pedir();
});
zona.addEventListener("pointerleave", () => { luz = null; pedir(); });

/* ── Menú (pantallas estrechas): se cierra al elegir, con Escape o al pulsar fuera ── */
const menu = document.querySelector(".menu");
addEventListener("click", e => { if (menu.open && !e.target.closest(".menu summary")) menu.open = false; });
menu.addEventListener("keydown", e => {
  if (e.key !== "Escape" || !menu.open) return;
  menu.open = false;
  menu.querySelector("summary").focus();
});

/* ── Escudos ── */
$("sw-escudos").addEventListener("change", e => {
  const activos = e.target.checked;
  $("ventana-escudos").classList.toggle("bajados", !activos);
  document.querySelector(".con").ariaHidden = activos ? null : "true";
  document.querySelector(".sin").ariaHidden = activos ? "true" : null;
  $("estado-escudos").textContent = activos ? T.escudos : T.bajados;
});

/* ── Conexiones ── */
const grupos = [...$("lista-conexiones").querySelectorAll("input")];
function contar() {
  const n = grupos.filter(i => i.checked).length;
  $("cifra").textContent = n;
  $("estado-conexiones").textContent = n === 0 ? T.ninguna : n === 1 ? T.una : n === grupos.length ? T.todas : T.varias(n);
}
$("lista-conexiones").addEventListener("change", contar);
$("permitir").addEventListener("click", () => { for (const i of grupos) i.checked = "rec" in i.dataset; contar(); });
$("ninguna").addEventListener("click", () => { for (const i of grupos) i.checked = false; contar(); });

/* ── Espacios ── */
document.querySelector(".segmentos").addEventListener("change", e => { $("etiqueta-via").textContent = e.target.value; });
$("cortar").addEventListener("click", e => {
  const caido = $("ruta-trabajo").classList.toggle("caido");
  e.target.setAttribute("aria-pressed", caido);
  e.target.textContent = caido ? T.recuperar : T.cortar;
  $("destino-trabajo").textContent = caido ? T.sinRed : T.proxy;
});

/* ── Sincronización: AES-256-GCM de verdad, con una clave que solo existe en esta página ── */
let clave, turno = 0;
async function cifrar() {
  const mio = ++turno;
  try {
    clave ??= await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt"]);
    const texto = new TextEncoder().encode($("claro").value), relleno = new Uint8Array(Math.max(132, texto.length));
    relleno.set(texto);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const cifrado = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, clave, relleno));
    if (mio !== turno) return;
    $("hex").textContent = [...iv, ...cifrado].map(b => b.toString(16).padStart(2, "0")).join("").match(/.{1,4}/g).join(" ");
  } catch {
    $("hex").textContent = T.sinCifrado;
  }
}
$("claro").addEventListener("input", cifrar);
cifrar();

/* ── Énfasis: los trece de Aegis, con sus valores ── */
const ENFASIS = ["", ".74 .1 8", ".76 .1 35", ".8 .1 75", ".8 .08 118", ".78 .06 150", ".78 .07 190", ".78 .07 230", ".74 .1 262", ".76 .08 295", ".74 .08 322", ".76 .07 350", ".78 .025 70", ".76 .035 260"];
ENFASIS.forEach((base, i) => {
  const nombre = T.enfasis[i];
  const l = document.createElement("label"), r = document.createElement("input"), s = document.createElement("span");
  Object.assign(r, { type: "radio", name: "enfasis", checked: !i, value: base, autocomplete: "off" });
  r.setAttribute("aria-label", nombre);
  l.title = nombre;
  if (base) {
    s.className = "color";
    s.style.setProperty("--muestra", `oklch(${base})`);
  }
  l.append(r, s);
  $("muestras").append(l);
});
$("muestras").addEventListener("change", e => {
  const raiz = document.documentElement;
  raiz.toggleAttribute("data-enfasis", !!e.target.value);
  raiz.style.setProperty("--base", `oklch(${e.target.value || "0 0 0"})`);
  pedir();
});

/* ── Por dentro ── */
const pestanas = [...document.querySelectorAll("[role=tab]")];
function elegir(p) {
  for (const o of pestanas) { o.setAttribute("aria-selected", o === p); o.tabIndex = o === p ? 0 : -1; }
  const img = $("img-dentro"), n = p.dataset.img;
  img.srcset = `${CAPTURAS}${n}-1000.webp 1000w, ${CAPTURAS}${n}-2000.webp 2000w`;
  img.src = `${CAPTURAS}${n}-2000.webp`;
  img.alt = p.dataset.alt;
  img.style.setProperty("--pos", `${p.dataset.pos}%`);
  $("pie-dentro").textContent = p.dataset.pie;
  $("panel").setAttribute("aria-labelledby", p.id);
}
for (const p of pestanas) {
  p.addEventListener("click", () => elegir(p));
  p.addEventListener("keydown", e => {
    const i = pestanas.indexOf(p), n = pestanas.length;
    const j = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (j === undefined) return;
    e.preventDefault();
    elegir(pestanas[j]);
    pestanas[j].focus();
  });
}
