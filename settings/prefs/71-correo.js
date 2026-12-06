/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Enlaces de correo (mailto:; correo-enlaces.sys.mjs y correo-mailto.sys.mjs; docs/PRIVACIDAD.md, «Enlaces de
// correo»; petición del usuario, 2026-12-06). Se cambia en Ajustes › Descargas › «Enlaces de correo».

// «sistema»: como Firefox, el programa de correo de Windows (Aegis no interviene). «directo»: la web del proveedor
// elegido, con la cuenta elegida. «completo»: al pulsar el enlace se elige el proveedor y la cuenta.
pref("aegis.correo.mailto.modo", "sistema");

// Las cuentas (aegis.correo.cuentas, JSON) y la del modo directo (aegis.correo.mailto.directo) no tienen valor de
// serie a propósito: así Gecko no las pasa a los procesos de las webs (llevan direcciones de correo).
