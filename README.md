# Generador de Paleta de Colores

Aplicación web estática e interactiva que genera paleta de colores aleatorias con un solo clic. Permite elegir la cantidad de colores (6, 8 o 9) y ver el código en formato **HSL** o **RGBA**.

Proyecto Integrador del **Módulo 1** . [Henry Academia]

## Demo

[Ver la aplicación online](https://alejandri2613.github.io/ProyectoM1_Alejandrodiaz/)

![Vista principal de la aplicación](docs/capturas/01-paleta.hsl.png.png)

## Funcionalidades

-Botón **"Generar Paleta"** que crea colores aleatorios.
-Selector de tamaño: **6, 8 o 9 colores**.
-Selector de formato: **HSL o RGBA**. Al cambiarlo, los mismo colores se muestran en el nuevo formato sin generar otros.
-**Microfreedback** con un toast que confirma cada acción.
-Diseño **responsive**: se adapta a celular, tablet y escritorio.
-**Accesible**: navagable con teclado, foco visible, labels asociados y buen contraste.

## tecnologías

-HTML5 semántico
-CSS3 (Flexbox, Grid y variables CSS)
-JavaScript (DOM y eventos)
-Git y Github
-GitHub pages

## Cómo usarla

1. Elegí la **cantidad de colores**(6, 8 o 9).
2. Elegí el **formato del código**(HSL o RGBA).
3. Tocá **"Generar paleta"**.
4. Si cambiás el formato, los códigos se actualizan al instante.

## ## 💻 Cómo ejecutarla en tu computadora

1. Cloná el repositorio:

```bash
git clone https://github.com/Alejandri2613/ProyectoM1_Alejandrodiaz.git
```

2. Abrí la carpeta en VS Code.
3. Abrí `index.html` con la extensión **Live Server** (botón *Go Live*), o directamente con doble clic en el navegador.

No necesita instalar dependencias.

## 🌐 Cómo desplegarla en GitHub Pages

1. Subí el proyecto a un repositorio **público** de GitHub.
2. Entrá a **Settings → Pages**.
3. En *Source*, elegí **Deploy from a branch**.
4. Seleccioná la rama **`main`** y la carpeta **`/ (root)`**, y tocá **Save**.
5. En 1 o 2 minutos el sitio queda disponible en `https://usuario.github.io/nombre-del-repo/`.

Cada `git push` a `main` actualiza el sitio automáticamente.

## 🧠 Decisiones técnicas

**Generación en HSL.** Los colores se generan en HSL porque permite controlar el resultado:

- el tono (`h`) va de 0 a 359,
- la saturación (`s`) se limita entre 40% y 90%, para evitar grises apagados,
- la luminosidad (`l`) se limita entre 35% y 75%, para evitar colores casi negros o casi blancos.

**Conversión a RGBA.** El formato RGBA se obtiene con una fórmula estándar de conversión HSL → RGB (función `hslARgb`).

**La paleta se guarda en memoria.** Los colores se guardan en un array (`paletaActual`). Así, al cambiar el formato se redibujan los mismos colores sin generar otros.

**Funciones pequeñas con una sola responsabilidad**, para evitar código duplicado:

- `generarColorHSL()` crea un color,
- `formatearColor()` devuelve el código en el formato elegido,
- `crearTarjetaColor()` arma la tarjeta de un color,
- `renderizarPaleta()` genera los colores y `dibujarPaleta()` los muestra,
- `mostrarToast()` muestra el microfeedback.

**Layout.** Usé **Flexbox** para los controles, que van en una dirección, y **CSS Grid** con `repeat(auto-fill, minmax(150px, 1fr))` para la paleta. Así las columnas se adaptan solas al tamaño de pantalla.

**Variables CSS** para colores, bordes y sombras: los estilos quedan consistentes y fáciles de cambiar.

**Accesibilidad:**

- etiquetas semánticas (`header`, `main`, `section`, `footer`),
- cada `select` asociado a su `label` (`for` / `id`),
- foco visible con `:focus-visible`,
- contraste de texto que cumple WCAG (mínimo 4.5:1),
- el toast usa `role="status"` y `aria-live="polite"`, así los lectores de pantalla lo anuncian,
- se respeta `prefers-reduced-motion` para quienes prefieren menos animaciones.

## 📁 Estructura del proyecto

```
ProyectoM1_Alejandrodiaz/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── docs/
    ├── capturas/
    └── uso-ia.md
```

## 📸 Capturas

| HSL | RGBA |
|---|---|
| ![Paleta en HSL](docs/capturas/01-paleta-hsl.png) | ![Paleta en RGBA](docs/capturas/02-paleta-rgba.png) |

| Toast de confirmación | Vista en celular |
|---|---|
| ![Toast](docs/capturas/03-toast.png) | ![Celular](docs/capturas/04-vista-celular.png) |Cómo ejecutarla en tu computadora

1. Cloná el repositorio:

```bash
git clone https://github.com/Alejandri2613/ProyectoM1_Alejandrodiaz.git
```

2. Abrí la carpeta en VS Code.
3. Abrí `index.html` con la extensión **Live Server** (botón *Go Live*), o directamente con doble clic en el navegador.

No necesita instalar dependencias.

## Cómo desplegarla en GitHub Pages

1. Subí el proyecto a un repositorio **público** de GitHub.
2. Entrá a **Settings → Pages**.
3. En *Source*, elegí **Deploy from a branch**.
4. Seleccioná la rama **`main`** y la carpeta **`/ (root)`**, y tocá **Save**.
5. En 1 o 2 minutos el sitio queda disponible en `https://usuario.github.io/nombre-del-repo/`.

Cada `git push` a `main` actualiza el sitio automáticamente.

## Decisiones técnicas

**Generación en HSL.** Los colores se generan en HSL porque permite controlar el resultado:

- el tono (`h`) va de 0 a 359,
- la saturación (`s`) se limita entre 40% y 90%, para evitar grises apagados,
- la luminosidad (`l`) se limita entre 35% y 75%, para evitar colores casi negros o casi blancos.

**Conversión a RGBA.** El formato RGBA se obtiene con una fórmula estándar de conversión HSL → RGB (función `hslARgb`).

**La paleta se guarda en memoria.** Los colores se guardan en un array (`paletaActual`). Así, al cambiar el formato se redibujan los mismos colores sin generar otros.

**Funciones pequeñas con una sola responsabilidad**, para evitar código duplicado:

- `generarColorHSL()` crea un color,
- `formatearColor()` devuelve el código en el formato elegido,
- `crearTarjetaColor()` arma la tarjeta de un color,
- `renderizarPaleta()` genera los colores y `dibujarPaleta()` los muestra,
- `mostrarToast()` muestra el microfeedback.

**Layout.** Usé **Flexbox** para los controles, que van en una dirección, y **CSS Grid** con `repeat(auto-fill, minmax(150px, 1fr))` para la paleta. Así las columnas se adaptan solas al tamaño de pantalla.

**Variables CSS** para colores, bordes y sombras: los estilos quedan consistentes y fáciles de cambiar.

**Accesibilidad:**

- etiquetas semánticas (`header`, `main`, `section`, `footer`),
- cada `select` asociado a su `label` (`for` / `id`),
- foco visible con `:focus-visible`,
- contraste de texto que cumple WCAG (mínimo 4.5:1),
- el toast usa `role="status"` y `aria-live="polite"`, así los lectores de pantalla lo anuncian,
- se respeta `prefers-reduced-motion` para quienes prefieren menos animaciones.

## Estructura del proyecto

```
ProyectoM1_Alejandrodiaz/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── docs/
    ├── capturas/
    └── uso-ia.md
```

## Capturas

| HSL | RGBA |
|---|---|
| ![Paleta en HSL](docs/capturas/01-paleta-hsl.png) | ![Paleta en RGBA](docs/capturas/02-paleta-rgba.png) |

| Toast de confirmación | Vista en celular |
|---|---|
| ![Toast](docs/capturas/03-toast.png) | ![Celular](docs/capturas/04-vista-celular.png) |

## Posibles mejoras

-Copiar el código de un color al hacer clic.
-Bloquear colores para conservarlos al generar una paleta nueva.
-Guardar paletas favoritas en `localStorage`.

## Autor

**Alejandro Diaz** . [GitHub](https://hithub.com/Alejandri2613)