// Mostrar/ocultar menú juegos
document.getElementById("btnJuegos").addEventListener("click", () => {
  document.getElementById("menuJuegos").classList.toggle("oculto");
});

const juegoDiv = document.getElementById("juego");

// ---------- INFO EXTRA ----------
const datosExtra = [
  "La obra fue escrita entre 1838 y 1840 pero publicada en 1871.",
  "Es considerada una denuncia contra la violencia del régimen rosista.",
  "Se la reconoce como uno de los primeros cuentos de la literatura argentina."
];
let indiceInfo = 0;

const flecha = document.getElementById("flecha");
const extraInfo = document.getElementById("extraInfo");

flecha.addEventListener("click", () => {
  flecha.classList.toggle("girar");
  extraInfo.classList.remove("oculto");
  extraInfo.textContent = datosExtra[indiceInfo];
  indiceInfo = (indiceInfo + 1) % datosExtra.length;
});

// ---------- TEST SOBRE EL MATADERO ----------
const preguntasMatadero = [
  { pregunta: "¿Quién escribió El Matadero?", opciones: ["Domingo Sarmiento", "Esteban Echeverría", "José Hernández"], respuesta: 1 },
  { pregunta: "¿En qué país se desarrolla la obra?", opciones: ["Chile", "Argentina", "Uruguay"], respuesta: 1 },
  { pregunta: "¿Qué representa el matadero?", opciones: ["La paz", "La violencia y opresión", "Un mercado de animales"], respuesta: 1 },
  { pregunta: "¿Qué género literario es?", opciones: ["Ensayo", "Cuento", "Novela"], respuesta: 1 },
  { pregunta: "¿Qué animal se menciona como símbolo?", opciones: ["Vaca", "Caballo", "Toro"], respuesta: 2 }
];

function iniciarTest() {
  let puntos = 0;
  let indice = 0;

  function mostrarPregunta() {
    if (indice < preguntasMatadero.length) {
      let p = preguntasMatadero[indice];
      juegoDiv.innerHTML = `
        <h2>Test sobre El Matadero</h2>
        <p>${p.pregunta}</p>
        ${p.opciones.map((op, i) => `<button class="opcion">${op}</button>`).join("")}
        <p>Puntuación: ${puntos}</p>
      `;
      document.querySelectorAll(".opcion").forEach((btn, i) => {
        btn.addEventListener("click", () => {
          if (i === p.respuesta) puntos++;
          indice++;
          mostrarPregunta();
        });
      });
    } else {
      juegoDiv.innerHTML = `<h2>Fin del Test</h2><p>Tu puntuación final es: ${puntos}/${preguntasMatadero.length}</p>`;
    }
  }

  mostrarPregunta();
}

// ---------- JUEGO IDENTIFICAR VERBOS ----------
const preguntasVerbos = [
  { frase: "El toro corre rápido.", verbo: "corre" },
  { frase: "Los carniceros trabajan en el matadero.", verbo: "trabajan" },
  { frase: "El juez observa la escena.", verbo: "observa" },
  { frase: "El joven lucha con valentía.", verbo: "lucha" },
  { frase: "Los hombres gritan fuerte.", verbo: "gritan" },
  { frase: "El río crece con las lluvias.", verbo: "crece" },
  { frase: "Los soldados marchan juntos.", verbo: "marchan" },
  { frase: "El niño lee un libro.", verbo: "lee" },
  { frase: "El escritor describe la violencia.", verbo: "describe" },
  { frase: "Los espectadores miran la pelea.", verbo: "miran" }
];

function iniciarVerbos() {
  let puntos = 0;
  let indice = 0;

  function mostrarFrase() {
    if (indice < preguntasVerbos.length) {
      let f = preguntasVerbos[indice];
      juegoDiv.innerHTML = `
        <h2>Identificar el Verbo</h2>
        <p>${f.frase}</p>
        <input type="text" id="respuesta" placeholder="Escribe el verbo">
        <button id="btnResponder">Responder</button>
        <p>Puntuación: ${puntos}</p>
      `;
      document.getElementById("btnResponder").addEventListener("click", () => {
        let resp = document.getElementById("respuesta").value.trim().toLowerCase();
        if (resp === f.verbo) puntos++;
        indice++;
        mostrarFrase();
      });
    } else {
      juegoDiv.innerHTML = `<h2>Fin del Juego</h2><p>Tu puntuación final es: ${puntos}/${preguntasVerbos.length}</p>`;
    }
  }

  mostrarFrase();
}

// ---------- GALERÍA DE IMÁGENES ----------
function iniciarImagenes() {
  const imagenes = ["imagenes/imagen1.jpg", "imagenes/imagen2.jpg", "imagenes/imagen3.jpg"];

  juegoDiv.innerHTML = `
    <h2>Biblioteca de Imágenes</h2>
    <div class="galeria">
      ${imagenes.map(img => `<img src="${img}" alt="Imagen educativa de El Matadero">`).join("")}
    </div>
  `;
}

// ---------- CAMBIO DE TEMA OSCURO/CLARO ----------
const btnTema = document.getElementById("toggleTema");
btnTema.addEventListener("click", () => {
  document.body.classList.toggle("claro");

  if (document.body.classList.contains("claro")) {
    btnTema.textContent = "🌙 Modo Oscuro";
  } else {
    btnTema.textContent = "☀️ Modo Claro";
  }
});

// ---------- CAMBIO DE IDIOMA (ES/EN) ----------
const textos = {
  es: {
    titulo: "El Matadero",
    subtitulo: "Obra de Esteban Echeverría",
    sobreObra: "Sobre la obra",
    descripcion: `"El Matadero" es un cuento de Esteban Echeverría considerado una de las primeras obras de la literatura argentina que combina lo político, social y literario.`,
    btnJuegos: "🎮 Juegos",
    btnTest: "📝 Test sobre El Matadero",
    btnVerbos: "🔤 Identificar el Verbo",
    btnImagenes: "🖼️ Imágenes",
    contactoTitulo: "Formulario de Contacto",
    labelNombre: "Nombre:",
    labelEmail: "Correo electrónico:",
    labelMensaje: "Mensaje:",
    btnEnviar: "Enviar",
    footerTexto: "Proyecto educativo - Lengua y Literatura"
  },
  en: {
    titulo: "The Slaughterhouse",
    subtitulo: "Work by Esteban Echeverría",
    sobreObra: "About the work",
    descripcion: `"The Slaughterhouse" is a short story by Esteban Echeverría considered one of the first works of Argentine literature that combines political, social, and literary aspects.`,
    btnJuegos: "🎮 Games",
    btnTest: "📝 Quiz about The Slaughterhouse",
    btnVerbos: "🔤 Identify the Verb",
    btnImagenes: "🖼️ Images",
    contactoTitulo: "Contact Form",
    labelNombre: "Name:",
    labelEmail: "Email:",
    labelMensaje: "Message:",
    btnEnviar: "Send",
    footerTexto: "Educational Project - Language and Literature"
  }
};

let idiomaActual = "es";
const btnIdioma = document.getElementById("toggleIdioma");

btnIdioma.addEventListener("click", () => {
  idiomaActual = idiomaActual === "es" ? "en" : "es";
  actualizarIdioma(idiomaActual);
});

function actualizarIdioma(idioma) {
  document.getElementById("titulo").textContent = textos[idioma].titulo;
  document.getElementById("subtitulo").textContent = textos[idioma].subtitulo;
  document.getElementById("sobreObra").textContent = textos[idioma].sobreObra;
  document.getElementById("descripcion").textContent = textos[idioma].descripcion;
  document.getElementById("btnJuegos").textContent = textos[idioma].btnJuegos;
  document.getElementById("btnTest").textContent = textos[idioma].btnTest;
  document.getElementById("btnVerbos").textContent = textos[idioma].btnVerbos;
  document.getElementById("btnImagenes").textContent = textos[idioma].btnImagenes;
  document.getElementById("contactoTitulo").textContent = textos[idioma].contactoTitulo;
  document.getElementById("labelNombre").textContent = textos[idioma].labelNombre;
  document.getElementById("labelEmail").textContent = textos[idioma].labelEmail;
  document.getElementById("labelMensaje").textContent = textos[idioma].labelMensaje;
  document.getElementById("btnEnviar").textContent = textos[idioma].btnEnviar;
  document.getElementById("footerTexto").textContent = textos[idioma].footerTexto;

  btnIdioma.textContent = idioma === "es" ? "🌐 English" : "🌐 Español";
}

// ---------- FORMULARIO CONTACTO ----------
document.getElementById("formContacto").addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  if (idiomaActual === "es") {
    alert(`Gracias por tu mensaje, ${nombre}!`);
  } else {
    alert(`Thank you for your message, ${nombre}!`);
  }
  document.getElementById("formContacto").reset();
});
