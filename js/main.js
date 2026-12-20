// Elementos de la red
const red = document.querySelector('.red');
const lienzo = red.querySelector('.red__lineas');
const nodos = red.querySelectorAll('.red__nodo');
const texto = document.querySelector('.red__texto');

// Qué punto está unido con cuál
const conexiones = [
  ['foto', 'datos'],
  ['foto', 'nube'],
  ['foto', 'desarrollo'],
  ['datos', 'powerbi'],
  ['datos', 'sqlserver'],
  ['datos', 'python'],
  ['datos', 'postgresql'],
  ['nube', 'azure'],
  ['nube', 'aws'],
  ['nube', 'kubernetes'],
  ['desarrollo', 'javascript'],
  ['desarrollo', 'nodejs'],
  ['desarrollo', 'nestjs'],
  ['desarrollo', 'express'],
  ['desarrollo', 'postgresql'],
  ['desarrollo', 'mongodb'],
  ['desarrollo', 'python'],
];

// Busca el elemento de un punto por su nombre
function buscarPunto(nombre) {
  if (nombre === 'foto') {
    return red.querySelector('.red__foto');
  }
  return red.querySelector(`[data-nodo="${nombre}"]`);
}

// Calcula el centro de un elemento, medido desde la esquina de la red
function obtenerCentro(elemento) {
  const caja = elemento.getBoundingClientRect();
  const base = red.getBoundingClientRect();
  return {
    x: caja.left + caja.width / 2 - base.left,
    y: caja.top + caja.height / 2 - base.top,
  };
}

// Dibuja todas las líneas en el lienzo
function dibujarLineas() {
  const escala = window.devicePixelRatio || 1;
  lienzo.width = red.clientWidth * escala;
  lienzo.height = red.clientHeight * escala;

  const pincel = lienzo.getContext('2d');
  pincel.scale(escala, escala);
  pincel.lineWidth = 1.5;
  pincel.strokeStyle = getComputedStyle(
    document.documentElement
  ).getPropertyValue('--color-linea');

  conexiones.forEach(([desde, hasta]) => {
    const inicio = obtenerCentro(buscarPunto(desde));
    const fin = obtenerCentro(buscarPunto(hasta));
    pincel.beginPath();
    pincel.moveTo(inicio.x, inicio.y);
    pincel.lineTo(fin.x, fin.y);
    pincel.stroke();
  });
}

dibujarLineas();
window.addEventListener('resize', dibujarLineas);
