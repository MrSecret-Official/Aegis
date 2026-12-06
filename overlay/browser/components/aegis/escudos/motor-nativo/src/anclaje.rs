/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

//! Aegis · Escudos: la comprobación de anclaje de adblock-rust para `||nombre^`, que usa el conjunto de dominios de
//! src/nucleo.rs para decidir exactamente igual que el motor.
//!
//! Origen: adblock-rust (Brave Software, MPL-2.0), en la copia de Mozilla `etp_engine`
//! (toolkit/components/content-classifier/etp_engine/src/filters/network_matchers.rs):
//! `is_anchored_by_hostname` y la comprobación final de `check_pattern_hostname_right_anchor_filter`, sin la rama del
//! comodín. Cambios de Aegis: nombres de variables y `str::find` en lugar de `memmem::find`.

/// La comprobación de adblock-rust para `||nombre^` sin opciones (filters/network_matchers.rs:
/// `check_pattern_hostname_right_anchor_filter` con `is_anchored_by_hostname`, sin comodín), con los cambios de la
/// cabecera.
pub fn casa_como_adblock(nombre: &str, host: &str) -> bool {
    let n = nombre.len();
    if n == 0 {
        return true;
    }
    let h = host.len();
    let anclado = if n > h {
        false
    } else if n == h {
        nombre == host
    } else if let Some(i) = host.find(nombre) {
        if i == 0 {
            nombre.ends_with('.') || host[n..].starts_with('.')
        } else if i == h - n {
            nombre.starts_with('.') || host[i - 1..].starts_with('.')
        } else {
            (nombre.ends_with('.') || host[n..].starts_with('.'))
                && (nombre.starts_with('.') || host[i - 1..].starts_with('.'))
        }
    } else {
        false
    };
    anclado && (h == n || host.ends_with(nombre))
}
