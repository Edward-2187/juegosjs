// Array con las opciones
const opciones = ["piedra", "papel", "tijera"];

function jugar(eleccionJugador) {
  // Opción aleatoria de la computadora
  const indiceAleatorio = Math.floor(Math.random() * 3);
  const eleccionComputadora = opciones[indiceAleatorio];

  // Mostrar elecciones
  document.getElementById("eleccion").innerText =
    `Tú elegiste: ${eleccionJugador} | Computadora eligió: ${eleccionComputadora}`;

  let mensaje = "";

  // Comparaciones y control de flujo
  if (eleccionJugador === eleccionComputadora) {
    mensaje = "🤝 ¡Empate!";
  } else if (
    (eleccionJugador === "piedra" && eleccionComputadora === "tijera") ||
    (eleccionJugador === "papel" && eleccionComputadora === "piedra") ||
    (eleccionJugador === "tijera" && eleccionComputadora === "papel")
  ) {
    mensaje = "🏆 ¡Ganaste!";
  } else {
    mensaje = "😢 Perdiste...";
  }

  document.getElementById("mensaje").innerText = mensaje;
}
