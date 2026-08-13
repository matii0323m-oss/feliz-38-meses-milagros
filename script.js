// ==========================================
// CONTADOR DESDE EL 13 DE JUNIO DE 2023
// ==========================================

const fechaInicio = new Date(2023, 5, 13, 0, 0, 0);

function actualizarContador() {

    const ahora = new Date();

    let anos =
        ahora.getFullYear() -
        fechaInicio.getFullYear();

    let meses =
        ahora.getMonth() -
        fechaInicio.getMonth();

    let dias =
        ahora.getDate() -
        fechaInicio.getDate();

    let horas =
        ahora.getHours() -
        fechaInicio.getHours();


    if (horas < 0) {

        horas += 24;

        dias--;

    }


    if (dias < 0) {

        const ultimoDiaMesAnterior =
            new Date(
                ahora.getFullYear(),
                ahora.getMonth(),
                0
            ).getDate();

        dias += ultimoDiaMesAnterior;

        meses--;

    }


    if (meses < 0) {

        meses += 12;

        anos--;

    }


    document.getElementById("anos").textContent =
        anos;

    document.getElementById("meses").textContent =
        meses;

    document.getElementById("dias").textContent =
        dias;

    document.getElementById("horas").textContent =
        horas;

}


actualizarContador();

setInterval(
    actualizarContador,
    60000
);


// ==========================================
// CORAZONES FLOTANDO
// ==========================================

function crearCorazon() {

    const corazon =
        document.createElement("div");

    corazon.classList.add(
        "corazon-flotante"
    );


    corazon.textContent =
        Math.random() > 0.5
        ? "♥"
        : "♡";


    corazon.style.left =
        Math.random() * 100 + "vw";


    corazon.style.fontSize =
        12 + Math.random() * 25 + "px";


    corazon.style.animationDuration =
        5 + Math.random() * 6 + "s";


    document.body.appendChild(corazon);


    setTimeout(() => {

        corazon.remove();

    }, 12000);

}


setInterval(
    crearCorazon,
    900
);


// ==========================================
// FOTOS
// ==========================================

const imagenes =
    document.querySelectorAll(".foto img");


imagenes.forEach(imagen => {

    imagen.addEventListener(
        "error",
        function() {

            this.style.display = "none";

            const placeholder =
                this.parentElement.querySelector(
                    ".sin-foto"
                );

            placeholder.style.display =
                "flex";

        }
    );

});