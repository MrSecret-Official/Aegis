<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/img/aegis-blanco.svg">
    <img src="docs/img/aegis-negro.svg" width="128" height="128" alt="Aegis">
  </picture>
</p>

<h1 align="center">Aegis Browser</h1>

<p align="center">
  Un navegador privado, limpio y rápido para Windows, basado en el código abierto de Firefox.<br>
  De <strong>Secret Studios</strong>.
</p>

<p align="center">
  <a href="https://apps.microsoft.com/detail/9P68GV1KD9XH"><strong>Descargar en la Microsoft Store</strong></a>
  ·
  <a href="https://github.com/MrSecret-Official/Aegis/releases/latest/download/Aegis-Setup.exe"><strong>Descargar el instalador</strong></a>
  ·
  <a href="https://mrsecret-official.github.io/Aegis/">Web</a>
  ·
  <a href="https://mrsecret-official.github.io/Aegis/privacidad/">Privacidad</a>
</p>

## Versión actual

**Aegis 162.0.211.0 (Dev fix 1)**, sobre Firefox 162.0.2. Windows 10 y 11 de 64 bits.

Dos formas de instalarlo, con el mismo navegador:

- **[Microsoft Store](https://apps.microsoft.com/detail/9P68GV1KD9XH)**: la Tienda firma el paquete y lo actualiza sola.
- **[Aegis Setup](https://github.com/MrSecret-Official/Aegis/releases/latest/download/Aegis-Setup.exe)**, el instalador: un solo archivo, sin permisos de administrador. Aegis avisa de cada versión
  nueva y tú decides cuándo instalarla.

Aegis Setup no lleva firma de código, así que Windows puede avisar al abrirlo. Con el **Control inteligente de
aplicaciones** activado, Windows lo bloquea: usa la Microsoft Store. Para saber si la descarga ha llegado entera, compara
su suma con [la publicada](https://github.com/MrSecret-Official/Aegis/releases/latest/download/Aegis-Setup.exe.sha256).
La suma está en el mismo sitio que el instalador, así que no prueba quién lo hizo; el paquete que sí va firmado es el de
la Microsoft Store.

```powershell
Get-FileHash .\Aegis-Setup.exe -Algorithm SHA256
```

Lo último:

- **Sincronización cifrada, sin cuentas:** tus marcadores, ajustes y espacios pasan de un equipo a otro con una carpeta
  tuya. Dentro solo hay archivos cifrados con un código que se queda en tus equipos.
- **Conexión por espacio:** un espacio de Workflow puede ir por su propio proxy SOCKS5 o HTTP, o por Tor. Si el proxy
  cae, ese espacio se queda sin red en vez de salir con tu IP.
- **Aegis anónimo:** la ventana con Tor, con el circuito a la vista, direcciones `.onion` y puentes propios.
- **Escudos con menos memoria**, widgets rediseñados, traducción de páginas desde el menú del botón derecho y acceso
  directo en el escritorio con un clic.

Un perfil abierto con esta versión ya no se puede abrir con una anterior.

## Qué hace

- **Cero telemetría.** Al abrirlo por primera vez no se conecta a nada hasta que terminas la bienvenida. Cada
  conexión que hace después tiene su interruptor en `about:conexiones`.
- **Escudos:** bloqueador de anuncios y rastreadores integrado, con listas de uBlock Origin, AdGuard, EasyList y
  Brave. Contador en la barra, panel por sitio y niveles Normal, Estricto y Estricto+.
- **Búsqueda limpia:** DuckDuckGo de serie; Google, Bing y los demás, sin rastreo ni anuncios añadidos.
- **Huella digital:** protección en cuatro niveles, de Básica a Caja fuerte, con permiso por sitio.
- **Contraseñas:** contraseña principal, sin exportación en claro, códigos de verificación (TOTP) y paso cifrado a
  otro Aegis con un código de seis palabras.
- **Aegis anónimo**, una ventana aparte que va por Tor, con puentes y «Nueva identidad». **No es Tor Browser**: si tu
  seguridad depende del anonimato, usa Tor Browser.
- **Sincronización** por una carpeta tuya, cifrada en tu equipo y apagada de serie.
- **Espacios** con datos y conexión propios, **contenedores**, modo Workflow con pestañas verticales, modo Acciones, temas y webs en oscuro.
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

El instalador está hecho con [Slint](https://slint.dev/).

## Contacto

mrsecret_official@protonmail.com

Aegis no está afiliado a Mozilla. Firefox es una marca de la Fundación Mozilla.
