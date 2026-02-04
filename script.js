const imgInterrogante = document.getElementById("interrogante");
const imgCara = document.getElementById("cara");
const imgCruz = document.getElementById("cruz");
const texto = document.getElementById("texto");
const btnJugar = document.getElementById("btnJugar");

let intervalo;
let mostrarCara = true;

btnJugar.addEventListener("click", () => {

    const opcion = document.querySelector('input[name="eleccion"]:checked');

    if (!opcion) {
        texto.textContent = "Debes elegir cara o cruz";
        return;
    }

    btnJugar.disabled = true;
    texto.textContent = "Lanzando la moneda...";

    imgInterrogante.classList.add("hidden");

    // Alternar cara y cruz cada 200ms
    intervalo = setInterval(() => {
        if (mostrarCara) {
            imgCara.classList.remove("hidden");
            imgCruz.classList.add("hidden");
        } else {
            imgCara.classList.add("hidden");
            imgCruz.classList.remove("hidden");
        }
        mostrarCara = !mostrarCara;
    }, 200);

    // Tiempo aleatorio entre 1000 y 2000 ms
    const tiempo = Math.floor(Math.random() * 1000) + 1000;

    setTimeout(() => {
        clearInterval(intervalo);

        const resultado = Math.random() < 0.5 ? "cara" : "cruz";

        imgCara.classList.add("hidden");
        imgCruz.classList.add("hidden");

        if (resultado === "cara") {
            imgCara.classList.remove("hidden");
        } else {
            imgCruz.classList.remove("hidden");
        }

        if (opcion.value === resultado) {
            texto.textContent = "Ha salido " + resultado + ". Has ganado";
        } else {
            texto.textContent = "Ha salido " + resultado + ". Has perdido";
        }

        btnJugar.disabled = false;

    }, tiempo);
});
