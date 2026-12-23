/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Aegis · sincronización cifrada por carpeta (versión Plus; overlay/browser/components/aegis/sincronizacion/).
//
// Ajustes › Sincronización. Con disponible en false no se ve la categoría, inicio() no hace nada y activar() se niega.
// La carpeta, los tipos y las claves no van en prefs: van cifrados en el perfil (aegis-sincronizacion/config.txt, con la
// bóveda), así que no se ven en about:config ni en prefs.js. Sin conexiones: solo archivos en la carpeta que elige el
// usuario (docs/CONEXIONES.md).
pref("aegis.sincronizacion.disponible", true);

// ¿Hay una sincronización activa en este perfil? La pone y la quita Aegis: con false (de serie), el arranque no carga
// ningún módulo de la sincronización. No dice nada más, ni la carpeta ni qué se sincroniza.
pref("aegis.sincronizacion.activa", false);
