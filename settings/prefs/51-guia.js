/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Guía de primeros pasos sobre la ventana (guia.sys.mjs). Sin red: solo recuerda por dónde va. Se abre una vez en la
// primera ventana normal (nunca en una privada) y se repite desde ☰, Ajustes › Acerca de o la acción «> tutorial».

// Paso en el que se cerró sin terminar (0 = ninguno): la próxima vez se retoma ahí, con lo elegido ya puesto.
pref("aegis.guia.paso", 0);
// Terminada (o descartada al final): no se vuelve a abrir sola.
pref("aegis.guia.hecha", false);
// Cerrada a medias con ✕ («Terminar más tarde»): no se vuelve a abrir sola en cada arranque; desde ☰ retoma en el
// paso guardado. Solo se retoma sola si se cerró Aegis (o la ventana) con la guía abierta.
pref("aegis.guia.aplazada", false);
// Lo mismo para el tutorial de Workflow (W1–W4).
pref("aegis.guia.workflow.paso", 0);
pref("aegis.guia.workflow.hecha", false);
// Ya se ofreció a este perfil: los perfiles de antes de la guía la ven una vez, empezando en Google.
pref("aegis.guia.ofrecida", false);
// Interruptores de conexiones tocados en la guía y aún sin aplicar (JSON). Nada se conecta hasta «Permitir y
// terminar»: si se cierra antes, se recuerdan aquí y la puerta sigue cerrada.
pref("aegis.guia.conexiones", "");
