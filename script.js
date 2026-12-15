

let nombreUsuario = "";
let actividad = "";
let girando = false;

// Crear lluvia de TE AMO
function crearMatrix() {

    const fondo = document.getElementById("matrix");

    for (let i = 0; i < 35; i++) {

        let columna = document.createElement("div");

        columna.classList.add("columna");
        columna.textContent = "TE AMO ♥ TE AMO ♥ TE AMO ♥ TE AMO ♥";

        columna.style.left = Math.random() * 100 + "%";
        columna.style.animationDuration =
            (5 + Math.random() * 10) + "s";

        columna.style.animationDelay =
            (-Math.random() * 10) + "s";

        fondo.appendChild(columna);
    }
}

// Iniciar fondo
crearMatrix();

// Opciones de la ruleta
const planes = [
    "Cine",
    "Picnic",
    "Noche de pelis",
    "Salir a ver q comer",
    "Noche de videojuegos",
    "Feria Navideña"
];

// Crear las opciones repetidas
function crearRuleta() {

    const ruleta = document.getElementById("ruleta");

    ruleta.innerHTML = "";

    for (let vuelta = 0; vuelta < 12; vuelta++) {

        planes.forEach(function(plan) {

            let opcion = document.createElement("div");

            opcion.classList.add("opcion");
            opcion.textContent = plan;

            ruleta.appendChild(opcion);
        });
    }

    // Posición inicial
    ruleta.style.transition = "none";
    ruleta.style.transform = "translateY(-2248px)";
}

// Iniciar ruleta
crearRuleta();

// Cambiar de pantalla
function mostrarPantalla(numero) {

    for (let i = 1; i <= 4; i++) {
        document.getElementById("pantalla" + i)
            .classList.add("oculto");
    }

    document.getElementById("pantalla" + numero)
        .classList.remove("oculto");
}

// Comprobar nombre
function entrar() {

    nombreUsuario = document.getElementById("nombre")
        .value.trim();

    if (nombreUsuario !== "Britney") {

        document.getElementById("error").textContent =
            "Inténtelo nuevamente ❤️";

        return;
    }

    document.getElementById("error").textContent = "";

    mostrarPantalla(2);
}

// Girar ruleta vertical
function girar() {

    if (girando) return;

    girando = true;

    const boton = document.getElementById("botonGirar");
    const ruleta = document.getElementById("ruleta");

    boton.disabled = true;

    document.getElementById("opcionesRuleta")
        .classList.add("oculto");

    document.getElementById("resultadoRuleta").textContent =
        "¡Veamos qué nos toca! ❤️";

    // Elegir resultado aleatorio
    let indice = Math.floor(Math.random() * planes.length);

    actividad = planes[indice];

    // Reiniciar posición sin animación
    ruleta.style.transition = "none";
    ruleta.style.transform = "translateY(-2248px)";

    // Forzar actualización del navegador
    ruleta.offsetHeight;

    // Elegir posición final
    let posicionFinal = 56 - ((6 + indice) * 64);

    // Iniciar animación
    ruleta.style.transition =
        "transform 5.1s cubic-bezier(0.12, 0.72, 0.18, 1)";

    setTimeout(function() {

        ruleta.style.transform =
            "translateY(" + posicionFinal + "px)";

    }, 50);

    // Esperar a que termine
    setTimeout(function() {

        girando = false;

        boton.disabled = false;
        boton.textContent = "🎲 Volver a girar";

        document.getElementById("resultadoRuleta").textContent =
            "¡La ruleta eligió: " + actividad + "! ❤️";

        document.getElementById("opcionesRuleta")
            .classList.remove("oculto");

    }, 5300);
}

// Confirmar plan
function seleccionarPlan() {

    mostrarPantalla(3);
}


// Confirmar hora y enviar correo
async function confirmar() {

    let seleccion = document.querySelector(
        'input[name="hora"]:checked'
    );

    if (!seleccion) {

        document.getElementById("errorHora").textContent =
            "A que hora le apetece ❤️";

        return;
    }

    let hora = seleccion.value;

    const boton = document.querySelector("#pantalla3 button");
    const mensaje = document.getElementById("errorHora");

    boton.disabled = true;
    mensaje.textContent = "Enviando tu elección... ❤️";

    try {

        await emailjs.send(
            "service_iosmygk",
            "template_jhhvmwc",
            {
                nombre: nombreUsuario,
                actividad: actividad,
                hora: hora
            },
            {
                publicKey: "zFmEoVOiTJt8ilBLX"
            }
        );

        // Si el correo se envía correctamente
        document.getElementById("mensajeFinal").textContent =
            "¡Ya está listo mi chinita!";

        document.getElementById("detalle").textContent =
            "Nuestra cita será: " + actividad +
            " a las " + hora + " recuerde ponerse bonita.";

        mostrarPantalla(4);

    } catch (error) {

        console.error("Error al enviar el correo:", error);

        mensaje.textContent =
            "No se pudo enviar la respuesta. Inténtalo nuevamente ❤️";

        boton.disabled = false;
    }
}