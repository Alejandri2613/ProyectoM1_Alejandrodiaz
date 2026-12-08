 // 1. Elementos del DOM
const selectTamano = document.getElementById("tamano");
const selectFormato = document.getElementById("formato");
const botonGenerar = document.getElementById("btn-generar");
const contenedorPaleta = document.getElementById("paleta");
const toast = document.getElementById("toast");
// 2. Número aleatorio entre min y max (incluidos)
function numeroAleatorio (min, max) {
    return Math.floor(Math.random()*(max - min + 1)) + min;
}

// 3. Generar un color HSL aleatorio 
function generarColorHSL(){
    return{
        h: numeroAleatorio(0, 359),
        s: numeroAleatorio(40, 90),
        l: numeroAleatorio(35, 75),
    };
}

// 4. Convertir HSL a RGB (fórmula estándar)
function hslARgb(h, s, l){
    s = s / 100;
    l = l / 100;

    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 -l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n)- 3, 9 - k(n)));

    return {
        r: Math.round(f(0) * 255),
        g: Math.round(f(8) * 255),
        b: Math.round(f(4) * 255),
    };
}
// 5. Devolver el código en el formato elegido
function formatearColor(color, formato) {
    if (formato === "rgba") {
    const { r, g, b } = hslARgb(color.h, color.s, color.l);
    return `rgba(${r}, ${g}, ${b}, 1)`;
  }
  return `hsl(${color.h}, ${color.s}%, ${color.l}%)`;
}

// 6. Crear la tarjeta (li) de un color
 function crearTarjetaColor(color, formato){
    const item = document.createElement("li");
    item.classList.add("color");

    const muestra = document.createElement("div");
    muestra.classList.add("color__muestra");
    muestra.style.backgroundColor = `hsl(${color.h}, ${color.s}%, ${color.l}%)`;

    const codigo = document.createElement("code");
    codigo.classList.add("color__codigo");
    codigo.textContent = formatearColor(color, formato);

    item.append(muestra, codigo);
    return item;
 }

 // 7. Colores de la paleta actual
 let paletaActual =[];

 // Generar colores nuevos y los dibuja
 function renderizarPaleta(){
    const cantidad = Number(selectTamano.value);
    paletaActual =[];

    for(let i = 0; i< cantidad; i++){
        paletaActual.push(generarColorHSL());
    } 

    dibujarPaleta();
}
// Dibujar los colores guardados con el formato elegido
function dibujarPaleta(){
    const formato = selectFormato.value;
    contenedorPaleta.innerHTML = "";

    paletaActual.forEach((color)=>{
        contenedorPaleta.append(crearTarjetaColor(color, formato));
    });
}

 // 8. Mostrar un mensaje temporal (toast)
 let temporizadorToast;

 function mostrarToast(mensaje){
    toast.textContent = mensaje;
    toast.classList.add("toast--visible");

    clearTimeout(temporizadorToast);
    temporizadorToast = setTimeout(()=>{
        toast.classList.remove("toast--visible");
    },2000);
}

// 9. Generar paleta + avisar al usuario
function generarPaleta(){
    renderizarPaleta();
    mostrarToast(`¡Paleta de ${selectTamano.value}colores generada!`);
}

// 10. Eventos
botonGenerar.addEventListener("click", generarPaleta);
selectFormato.addEventListener("change", () => {
    dibujarPaleta();
    mostrarToast(`formato cambiado a ${selectFormato.value.toUpperCase()}`);
});

// Paleta inicial al cargar la pagina
renderizarPaleta();

