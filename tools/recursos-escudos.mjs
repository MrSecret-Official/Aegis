/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * Aegis · recursos de Escudos: junta, al construir Aegis, los recursos neutros y los scriptlets que usan las listas
 * ($redirect y ##+js) en el formato `Resource` de adblock-rust. Lo lanza `aegis.py recursos-escudos` con el Node de
 * mozbuild sobre las fuentes ya verificadas (sha256 de upstream.json); el navegador nunca descarga nada de esto.
 *
 *   node recursos-escudos.mjs <uBlock-x.y.z> <adblock-resources-…> <salida.json>
 *
 * - Scriptlets de uBlock Origin (src/js/resources/scriptlets.js, un módulo ES): cada uno con su código
 *   (fn.toString()), alias, dependencias (las funciones «.fn», tipo fn/javascript) y permiso: los que piden confianza
 *   (requiresTrust) y todos los que se llaman «trusted-*» (en 1.75.0, trusted-prevent-xhr no lo pide) llevan el bit 0
 *   del PermissionMask, que solo tienen las listas de uBlock Origin.
 *   Es lo mismo que hace Brave (brave-core-crx-packager, lib/adBlockRustUtils.js).
 * - Recursos neutros de uBlock Origin (src/web_accessible_resources/, con el índice de src/js/redirect-resources.js):
 *   nombre, alias y tipo por la extensión, como el ensamblador de adblock-rust (resource_assembler.rs). Los que
 *   necesitan parámetros (click2load.html) no sirven para una redirección data: y se quedan fuera. Los que uBO marca
 *   con requiresTrust (google-ima-dai.js, que hace peticiones con credenciales) llevan el bit 0: adblock-rust no sirve
 *   como $redirect un recurso con permiso, así que una regla que lo pida corta la petición.
 * - Recursos de Brave (adblock-resources: metadata.json y resources/).
 *
 * Un nombre o alias repetido se queda con el primero (scriptlets, luego recursos de uBO, luego Brave) y se avisa.
 *
 * CAMBIOS: la única modificación del código de uBlock Origin, una lista cerrada (apuntada en NOTICE.md). Cada cambio
 * tiene que casar exactamente una vez con el texto de su scriptlet; si no (otra versión de uBO), el generador falla y
 * se revisa a mano.
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [ubo, brave, salida] = process.argv.slice(2);
if (!ubo || !brave || !salida) {
  console.error("uso: node recursos-escudos.mjs <uBlock-x.y.z> <adblock-resources-…> <salida.json>");
  process.exit(2);
}

const MIME = {
  css: "text/css",
  gif: "image/gif",
  html: "text/html",
  js: "application/javascript",
  json: "application/json",
  mp3: "audio/mp3",
  mp4: "video/mp4",
  png: "image/png",
  txt: "text/plain",
  xml: "text/xml",
};
const mimeDe = nombre => MIME[path.extname(nombre).slice(1)] ?? "application/octet-stream";
const TEXTO = new Set(["application/javascript", "text/html", "text/plain"]);
const base64 = datos => Buffer.from(datos).toString("base64");

/**
 * Cambios al código de los scriptlets de uBO: {recurso, antes, despues}, con el motivo en un comentario encima. El
 * texto nuevo va en inglés y sin nombrar a Aegis: se inyecta en las webs.
 */
const CAMBIOS = [
  {
    recurso: "edit-inbound-object.fn",
    // Medido (2026-11-30, YouTube, Firefox 160): las seis reglas `trusted-edit-inbound-object, JSON.stringify` de
    // «uBlock filters – Quick fixes» envuelven JSON.stringify, y cada envoltura copiaba entero (JSON.parse de
    // JSON.stringify) cada objeto que la página convierte a texto, varias veces por segundo durante el vídeo. Era
    // casi todo el exceso de la pestaña frente a Firefox (hilo principal 10,4 % frente a 3 %). Todas empiezan por un
    // filtro positivo sobre la raíz, `[?.attestationRequest]`, que solo casa si la raíz tiene esa propiedad
    // (JSONPath.#getMatchesFromExpr con v2 = false; #evaluateExpr acepta también la propiedad heredada). La copia
    // JSON (o structuredClone en uBO 1.77) solo tiene las propiedades propias del original, salvo que este tenga
    // toJSON, y hereda de Object.prototype. Así que, si el original no es un array, no tiene toJSON ni esa propiedad
    // propia y la clave no está en Object.prototype (`in`, sin ejecutar getters), la regla no puede editar nada y se
    // salta la copia. Ante cualquier excepción (un Proxy de la página) se sigue el camino de uBO: el resultado es el
    // mismo (auditor de privacidad, 2026-11-30: claves como toString o __proto__, y Object.prototype tocado por la
    // página). Sin atajo si la ruta lleva «;$»: es lo único que vuelve a la raíz a mitad de ruta (JSONPath.#compile:
    // «;$» y los cuantificadores «{n,m};$», que con mínimo 0 aceptan el conjunto vacío del filtro y siguen desde la
    // raíz; guardián, 2026-11-30). Un «;$» dentro de un valor también lo quita: solo cuesta rendimiento.
    // Además (2026-12-01, con cualquier ruta): un valor que no es un objeto (undefined, una función, un número…) y no
    // tiene toJSON nunca da una copia editable: JSON.parse(JSON.stringify(undefined)) lanza un SyntaxError que se
    // descarta, y cada error guarda su pila. En YouTube eran ~10 MB de SavedFrame en la página y el saveCurrentStack
    // del perfil (out/pruebas/2026-12-01-memoria-youtube/). uBO 1.77 hace lo mismo (typeof objBefore === 'object').
    // Con toJSON (también en un prototipo que haya tocado la página) se sigue el camino de uBO.
    antes: "    const editObj = obj => {\n        let clone;\n",
    despues:
      "    // Modified (2026-11-30): a query that starts with a positive root filter\n" +
      "    // `[?.key]` and never goes back to the root (no `;$`) cannot match an\n" +
      "    // object whose JSON copy lacks `key`: not an array, no toJSON, no own\n" +
      "    // `key` and `key` not in Object.prototype. Only then the costly clone is\n" +
      "    // skipped; on any exception the original path runs. The outcome is\n" +
      "    // unchanged.\n" +
      "    const rootKey = jsonq.includes(';$')\n" +
      "        ? undefined\n" +
      "        : /^\\$?\\[\\?\\.([A-Za-z_$][\\w$]*)\\](?=[[.+=]|$)/.exec(jsonq)?.[1];\n" +
      "    // Also, a value that is not an object (and has no toJSON) can never become an\n" +
      "    // editable object: its copy would be a primitive or throw (JSON.parse of\n" +
      "    // undefined), and each thrown error saves a stack. Skipped too.\n" +
      "    const objectProto = Object.prototype;\n" +
      "    const cannotMatch = obj => {\n" +
      "        try {\n" +
      "            if ( typeof obj !== 'object' || obj === null ) {\n" +
      "                return typeof obj?.toJSON !== 'function';\n" +
      "            }\n" +
      "            if ( rootKey === undefined ) { return false; }\n" +
      "            return Array.isArray(obj) === false &&\n" +
      "                typeof obj.toJSON !== 'function' &&\n" +
      "                JSONPath.hasOwn(obj, rootKey) === false &&\n" +
      "                (rootKey in objectProto) === false;\n" +
      "        } catch {\n" +
      "            return false;\n" +
      "        }\n" +
      "    };\n" +
      "    const editObj = obj => {\n" +
      "        if ( cannotMatch(obj) ) { return; }\n" +
      "        let clone;\n",
  },
];

/** Aplica a `codigo` los cambios de `nombre` (cada uno, exactamente una vez) y los marca como hechos. */
function aplicarCambios(nombre, codigo) {
  for (const c of CAMBIOS) {
    if (c.recurso != nombre) {
      continue;
    }
    const veces = codigo.split(c.antes).length - 1;
    if (veces != 1) {
      throw new Error(`${nombre}: el cambio casa ${veces} veces (tiene que ser 1): revisa CAMBIOS con esta versión de uBO`);
    }
    codigo = codigo.replace(c.antes, () => c.despues);
    c.hecho = true;
  }
  return codigo;
}

const recursos = [];
const usados = new Map();
const avisos = [];

function anadir(r, origen) {
  const nombres = [r.name, ...(r.aliases ?? [])];
  const repetido = nombres.find(n => usados.has(n));
  if (repetido) {
    avisos.push(`${origen}: «${repetido}» ya viene de ${usados.get(repetido)}; se queda el primero`);
    return;
  }
  for (const n of nombres) {
    usados.set(n, origen);
  }
  recursos.push(r);
}

// ── Scriptlets de uBlock Origin ──
const { builtinScriptlets } = await import(pathToFileURL(path.join(ubo, "src/js/resources/scriptlets.js")).href);
let scriptlets = 0;
let deConfianza = 0;
for (const s of builtinScriptlets) {
  if (typeof s.fn != "function" || typeof s.name != "string") {
    throw new Error(`scriptlet sin función o sin nombre: ${JSON.stringify(s.name)}`);
  }
  const codigo = aplicarCambios(s.name, s.fn.toString());
  const dependencia = s.name.endsWith(".fn");
  // Lo que se inyecta lo llama adblock-rust por su nombre: tiene que ser «function nombre(». Una dependencia se pega
  // tal cual delante (puede ser una clase, como ArglistParser).
  if (!dependencia && !/^function\s+[^()\s{}]+\s*\(/.test(codigo)) {
    throw new Error(`${s.name}: no empieza por «function nombre(» (adblock-rust no sabría llamarlo)`);
  }
  if (dependencia && !/^(?:async\s+)?(?:function\s*\*?\s*|class\s+)[^()\s{}]+/.test(codigo)) {
    throw new Error(`${s.name}: una dependencia tiene que ser una función o una clase con nombre`);
  }
  const dependencias = (s.dependencies ?? []).map(d => (typeof d == "function" ? d.details?.name : d));
  if (dependencias.some(d => typeof d != "string")) {
    throw new Error(`${s.name}: una dependencia sin nombre`);
  }
  const r = {
    name: s.name,
    aliases: s.aliases ?? [],
    kind: { mime: dependencia ? "fn/javascript" : "application/javascript" },
    content: base64(codigo),
  };
  if (dependencias.length) {
    r.dependencies = dependencias;
  }
  if (s.requiresTrust || s.name.startsWith("trusted-")) {
    r.permission = 1;
    deConfianza++;
  }
  anadir(r, "uBO scriptlets");
  scriptlets++;
}
const sinAplicar = CAMBIOS.filter(c => !c.hecho).map(c => c.recurso);
if (sinAplicar.length) {
  throw new Error(`cambios sin aplicar (¿ya no existe el scriptlet?): ${sinAplicar.join(", ")}`);
}

// ── Recursos neutros de uBlock Origin ──
const { default: mapa } = await import(pathToFileURL(path.join(ubo, "src/js/redirect-resources.js")).href);
const war = path.join(ubo, "src/web_accessible_resources");
let neutros = 0;
let neutrosDeConfianza = 0;
for (const [nombre, detalles] of mapa) {
  if (detalles.params) {
    continue;
  }
  const mime = mimeDe(nombre);
  let datos = fs.readFileSync(path.join(war, nombre));
  if (TEXTO.has(mime)) {
    datos = Buffer.from(datos.toString("utf8").replaceAll("\r", ""), "utf8");
  }
  const alias = detalles.alias === undefined ? [] : [].concat(detalles.alias);
  const r = { name: nombre, aliases: alias, kind: { mime }, content: base64(datos) };
  if (detalles.requiresTrust) {
    r.permission = 1;
    neutrosDeConfianza++;
  }
  anadir(r, "uBO web_accessible_resources");
  neutros++;
}

// ── Recursos de Brave ──
const metadatos = JSON.parse(fs.readFileSync(path.join(brave, "metadata.json"), "utf8"));
let deBrave = 0;
for (const m of metadatos) {
  const datos = fs.readFileSync(path.join(brave, "resources", m.resourcePath));
  const r = { name: m.name, aliases: m.aliases ?? [], kind: m.kind, content: base64(datos) };
  if (m.dependencies?.length) {
    r.dependencies = m.dependencies;
  }
  if (m.permission) {
    r.permission = m.permission;
  }
  anadir(r, "Brave adblock-resources");
  deBrave++;
}

fs.writeFileSync(salida, JSON.stringify(recursos));
for (const a of avisos) {
  console.log(`  aviso: ${a}`);
}
console.log(
  JSON.stringify({
    total: recursos.length,
    scriptlets,
    deConfianza,
    neutros,
    neutrosDeConfianza,
    deBrave,
    cambios: CAMBIOS.length,
    repetidos: avisos.length,
  })
);
