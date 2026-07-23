// ===========================
// Calculadora de la Media de Notas
// script.js
// ===========================

// ---------- MODO OSCURO ----------

const botonTema = document.getElementById("tema");

if (botonTema) {

    botonTema.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            botonTema.innerHTML = "☀️ Modo claro";
        } else {
            botonTema.innerHTML = "🌙 Modo oscuro";
        }

    });

}


// ---------- BOTONES DE DESCARGA ----------

const botones = document.querySelectorAll(".btn");

botones.forEach((boton) => {

    boton.addEventListener("click", () => {

        boton.style.transform = "scale(0.95)";

        setTimeout(() => {
            boton.style.transform = "scale(1)";
        }, 150);

    });

});


// ---------- BOTÓN VOLVER ARRIBA ----------

const arriba = document.createElement("button");

arriba.innerHTML = "⬆";

arriba.id = "arriba";

document.body.appendChild(arriba);


window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        arriba.style.display = "block";
    } else {
        arriba.style.display = "none";
    }

});


arriba.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ---------- AÑO AUTOMÁTICO ----------

const footer = document.querySelector("footer");

if (footer) {

    footer.innerHTML +=
        `<p>© ${new Date().getFullYear()} Calculadora de la Media de Notas</p>`;

}


// ---------- MENSAJE DE BIENVENIDA ----------

window.addEventListener("load", () => {

    console.log("Calculadora de la Media de Notas cargada correctamente.");

});