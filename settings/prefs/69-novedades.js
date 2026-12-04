/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Novedades de Aegis (about:novedades, novedades.sys.mjs; petición del usuario, 2026-12-01). Página interna, sin red:
// sus textos van dentro de la build.

// Abrir las novedades en una pestaña la primera vez que se arranca una versión estable nueva (no con un «dev fix»,
// ni en el primer arranque de un perfil nuevo, que ya tiene la bienvenida). Se apaga en Ajustes › Acerca de ›
// Novedades; la página se puede abrir siempre desde allí.
pref("aegis.novedades.abrir", true);
