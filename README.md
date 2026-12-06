<p align="center">
  <img src="docs/img/aegis-icono.png" width="128" height="128" alt="Aegis">
</p>

<h1 align="center">Aegis Browser</h1>

<p align="center">
  Un navegador privado, limpio y rápido para Windows, basado en el código abierto de Firefox.<br>
  De <strong>Secret Studios</strong>.
</p>

<p align="center">
  <a href="https://apps.microsoft.com/detail/9P68GV1KD9XH"><strong>Descargar en la Microsoft Store</strong></a>
  ·
  <a href="https://mrsecret-official.github.io/Aegis/">Web</a>
  ·
  <a href="https://mrsecret-official.github.io/Aegis/privacidad/">Privacidad</a>
</p>

## Versión actual

**Aegis 161.0.3.0 (Dev fix 3)**, sobre Firefox 161.0. Windows 10 y 11 de 64 bits.

Se instala y se actualiza desde la [Microsoft Store](https://apps.microsoft.com/detail/9P68GV1KD9XH), que firma el
paquete.

Lo último:

- **Contraseña principal:** al cancelar el desbloqueo, ya no se vuelve a pedir una y otra vez.
- **Contraseñas más protegidas:** una contraseña copiada se borra del portapapeles a los 45 segundos, la
  ventana con Tor no guarda contraseñas y hay dos protecciones más en Ajustes.
- **Novedades** rediseñadas, traductor y visor de PDF con el aspecto de Aegis y una ventana «Acerca de» nueva.
- **Escudos más ligeros:** en YouTube, menos procesador; en conjunto, menos memoria que Firefox con un bloqueador
  aparte.

## Qué hace

- **Cero telemetría.** Al abrirlo por primera vez no se conecta a nada hasta que terminas la bienvenida. Cada
  conexión que hace después tiene su interruptor en `about:conexiones`.
- **Escudos:** bloqueador de anuncios y rastreadores integrado, con listas de uBlock Origin, AdGuard, EasyList y
  Brave. Contador en la barra, panel por sitio y niveles Normal, Estricto y Estricto+.
- **Búsqueda limpia:** DuckDuckGo de serie; Google, Bing y los demás, sin rastreo ni anuncios añadidos.
- **Huella digital:** protección en cuatro niveles, de Básica a Caja fuerte, con permiso por sitio.
- **Contraseñas:** contraseña principal, sin exportación en claro, códigos de verificación (TOTP) y paso cifrado a
  otro Aegis con un código de seis palabras.
- **Ventana con Tor**, con puentes y «Nueva identidad». Aegis con Tor **no es Tor Browser**: si tu seguridad depende
  de ello, usa Tor Browser.
- **Contenedores**, modo Workflow con pestañas verticales, modo Acciones, temas y webs en oscuro.
- **Seis idiomas:** español, inglés, portugués de Brasil, francés, alemán e italiano, según Windows.

Ningún bloqueador es indetectable al 100 %, y el buscador sigue viendo lo que buscas y tu IP.

## Qué hay en este repositorio

Aegis parte de la fuente oficial de Firefox Release de cada versión. Aquí está el código fuente que exige la licencia
de Firefox, la [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/), para la versión publicada:

| Carpeta | Qué es |
|---|---|
| `upstream.json` | La versión exacta de Firefox (y su suma sha256) sobre la que se construye Aegis |
| `patches/` | Todos los cambios de Aegis a archivos de Firefox, en el orden en que se aplican (`patches/series`) |
| `overlay/browser/branding/aegis/` | La marca de Aegis para el sistema de compilación, derivada de la de Firefox |
| `settings/prefs/` | Las preferencias de serie de Aegis (van en su propio archivo del paquete, `defaults/preferences/aegis.js`) |
| `tools/l10n-cambios.json` | Los cambios de Aegis a las traducciones de Firefox |
| `overlay/browser/components/aegis/tor/` | Lo adaptado de Tor Browser (`proceso.sys.mjs`, `aislamiento.sys.mjs`) |
| `tools/recursos-escudos.mjs` | El cambio de Aegis a un *scriptlet* de uBlock Origin (GPL-3.0), en `CAMBIOS` |
| `overlay/browser/themes/addons/` | Las vistas previas de los temas (`aegis-*/preview.svg`) y los marcadores de serie vacíos (`aegis-marcadores/default-bookmarks.html`), adaptados de Firefox |
| `overlay/browser/components/aegis/escudos/motor-nativo/src/anclaje.rs` | La comprobación de anclaje de adblock-rust que usa Escudos |

La fuente de Firefox de cada versión está en [archive.mozilla.org](https://archive.mozilla.org/pub/firefox/releases/).
Los avisos de terceros (fuentes, listas de filtros, diccionarios…) están en [NOTICE.md](NOTICE.md).

El resto del código de Aegis es de Secret Studios y no se publica aquí.

## Contacto

mrsecret_official@protonmail.com

Aegis no está afiliado a Mozilla. Firefox es una marca de la Fundación Mozilla.
