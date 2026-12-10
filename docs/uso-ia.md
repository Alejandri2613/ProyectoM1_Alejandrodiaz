#  Documentación del uso de IA

## Herramienta utilizada

**Claude** (Anthropic), en formato de chat.

## Cómo la usé

Mi objetivo no era copiar y pegar código, sino **aprender mientras construía el proyecto**. Por eso le pedí a la IA que:

- me guiara **paso a paso**, desde cero,
- me explicara **para qué sirve cada línea**,
- me ayudara a **entender y resolver los errores** que iban apareciendo.

Todo el código lo escribí yo en VS Code, lo probé en el navegador y lo subí a GitHub con mis propios commits.

---

## Registro de prompts

### 1. Planificación del proyecto

**Prompt:**
> "Necesito que me des una mano a armar mi proyecto integrador [...] No quiero solo copiar y pegar, sino que también quiero aprender."

**Resultado:** la IA propuso un plan en 7 pasos (Git → HTML → CSS → JS → pruebas → deploy → documentación) y me hizo preguntas sobre la consigna y mi nivel antes de empezar.

**Cómo influyó:** me ayudó a priorizar el **MVP antes que los extras**, que es uno de los errores comunes de la consigna.

![Prompt inicial](capturas/ia/ia-01a-prompt-inicial.png)
![Plan propuesto](capturas/ia/ia-01b-plan.png)

---

### 2. Elección del formato: HSL + RGBA

**Prompt:** le pasé la consigna completa y le dije:
> "Me gustaría elegir HSL y RGBA."

**Resultado:** la IA propuso generar los colores en HSL, para controlar saturación y luminosidad, y convertirlos a RGBA con una función.

**Cómo influyó:** fue la **decisión técnica principal** del proyecto. Está explicada en el README.

![Elección de formato](capturas/ia/ia-02-eleccion-formato.png)

---

### 3. Error: los archivos quedaron en una subcarpeta

**Prompt:** le mandé una foto de la terminal después del primer commit.

**Resultado:** la IA detectó que los archivos estaban dentro de una carpeta `paleta-colores/`, y que GitHub Pages necesita el `index.html` en la raíz. Lo corregí con `git mv`.

**Cómo influyó:** aprendí que la estructura de carpetas importa para el despliegue y a mover archivos sin perder el historial.

---

### 4. Error: el CSS no cargaba

**Prompt:**
> "Saltan algunos errores en la terminal. Pero es porque aún faltan crear cosas, ¿no?"

**Resultado:** no era por lo que faltaba. El `<link>` apuntaba a `style.css` en lugar de `css/styles.css`, y por eso el navegador mostraba el error *MIME type 'text/html'*.

**Cómo influyó:** aprendí a **leer los errores de la consola** y que las rutas tienen que coincidir exactamente.

![Error CSS en la consola](capturas/ia/ia-04a-error-css-mime.png)
![Solución del error CSS](capturas/ia/ia-04b-solucion-css.png)

---

### 5. Error: un texto "fantasma" en la página

**Prompt:**
> "Sigue figurando el texto."

**Resultado:** usando el **inspector del navegador** descubrimos que a una etiqueta `<meta>` le faltaba el cierre `">`. Eso hacía que el navegador no reconociera el `<title>` y lo mostrara como texto en la página.

**Cómo influyó:** aprendí a usar las **DevTools** (Elements) para investigar problemas.

---

### 6. Errores de CSS que no muestran error

**Prompt:** le mandé capturas de todo mi `styles.css` porque la letra seguía con serifa y había un espacio vacío grande.

**Resultado:** la IA encontró varios errores de tipeo:

- `system.ui` en lugar de `system-ui`,
- `--colort-texto-suave`,
- `translateX` repetido en lugar de `translateY`,
- y al `main` le faltaba `flex-direction: column`.

**Cómo influyó:** aprendí que **CSS ignora en silencio** lo que no entiende, así que hay que revisar el código con mucho cuidado.

---

### 7. Error de JavaScript: `classList`

**Prompt:**
> "Toco generar paleta pero no funciona."

**Resultado:** el error `Cannot read properties of undefined (reading 'add')` en la línea 54 se debía a `classList` mal escrito.

**Cómo influyó:** aprendí a leer el mensaje, la **línea del error** y el recorrido de funciones (stack trace), y que **JavaScript distingue mayúsculas de minúsculas**.

![Error classList](capturas/ia/ia-07a-error-classlist.png)
![Cómo leer el error](capturas/ia/ia-07b-explicacion-classlist.png)

---

### 8. Error: RGBA no funcionaba

**Prompt:**
> "Funciona correctamente pero el problema es cuando elijo RGBA. No funciona."

**Resultado:** el error `n is not defined` estaba en la función `hslARgb`, que solo se ejecuta con RGBA. Además, la IA propuso una mejora: guardar la paleta en un array para **cambiar el formato sin generar colores nuevos**.

**Cómo influyó:** aprendí a **probar todas las opciones** de la app, no solo la principal.

![Error n is not defined](capturas/ia/ia-08b-error-n-not-defined.png)

---

### 9. Despliegue y documentación

**Prompts:**
> "¿Cómo subo mi proyecto?"

> "¿Me ayudarías a realizar también el README y la documentación del uso de la IA?"

**Resultado:** la IA me guió por la configuración de GitHub Pages y me dio una estructura para el README y para este documento, que completé y adapté.

---

## Qué hice yo y qué hizo la IA

| Yo | La IA |
|---|---|
| Escribí todo el código en VS Code | Explicó cada parte del código |
| Probé la app en el navegador y el celular | Ayudó a interpretar los errores |
| Hice los commits y el deploy | Sugirió mejoras y buenas prácticas |
| Tomé las decisiones finales | Propuso opciones para elegir |

## Lo que aprendí

- Usar **Git** desde la terminal: `add`, `commit` y `push`, con mensajes claros.
- Escribir **HTML semántico y accesible**.
- Usar **Flexbox y Grid**, y variables CSS.
- Manipular el **DOM** y manejar **eventos** con JavaScript.
- **Leer errores de la consola** y usar el **inspector** para encontrar problemas.
- Publicar un sitio con **GitHub Pages**.

## Reflexión

Para mí parecer una de las cosas que más me costo fue poder entender y entender los errores de Js. Y agarrarle la mano a los codigos de Git (commit,etc).
Lo que me sorprendio, aparte de todo el proceso que hay detras de una estructura en una web, fue lo complejo y bien conectado que tiene que estar conectado y bien escrito, como un solo punto, coma o incluso espacio mal colocado puede romper toda la fuente.
Realmente la IA fue una ayuda muy grande y una "guia", a lo que denomino como un "mapa", ya que no cuento con experencia ni conocimiento dentro de este mundo de desarrollo. En especial durante los errores del codigo en JavaScipt y en CSS,
Y como yo lo implementaría en mi futuro proyecto ya sería de una forma más concreta o en ciertos errores a la hora ded realizar la fuente y la estructura. Ya que después de este proyecto ya tengo y cuento con conocimientos nuevos y ídeas nuevas.