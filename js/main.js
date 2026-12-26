// Elementos de la red
const red = document.querySelector('.red');
const lienzo = red.querySelector('.red__lineas');
const nodos = red.querySelectorAll('.red__nodo');
const titulo = document.querySelector('.red__titulo');
const detalle = document.querySelector('.red__detalle');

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
  ['nube', 'docker'],
  ['desarrollo', 'javascript'],
  ['desarrollo', 'nodejs'],
  ['desarrollo', 'nestjs'],
  ['desarrollo', 'express'],
  ['desarrollo', 'postgresql'],
  ['desarrollo', 'mongodb'],
  ['desarrollo', 'python'],
];

// La frase de cada punto está en traducciones.js, con la clave "red.<punto>"

// Punto que está activo en este momento
let activo = 'foto';

// Lee un color guardado en las variables del CSS
function leerColor(variable) {
  return getComputedStyle(document.documentElement).getPropertyValue(variable);
}

// Busca el elemento de un punto por su nombre
function buscarPunto(nombre) {
  if (nombre === 'foto') {
    return red.querySelector('.red__foto');
  }
  return red.querySelector(`[data-nodo="${nombre}"]`);
}

// Calcula el centro y el tamaño de un elemento, medidos desde la esquina de la red
function obtenerCaja(elemento) {
  const caja = elemento.getBoundingClientRect();
  const base = red.getBoundingClientRect();
  return {
    x: caja.left + caja.width / 2 - base.left,
    y: caja.top + caja.height / 2 - base.top,
    ancho: caja.width / 2,
    alto: caja.height / 2,
  };
}

// Punto del borde de una caja en dirección a otro punto (para que la línea no tape el texto)
function puntoEnBorde(caja, haciaX, haciaY) {
  const dx = haciaX - caja.x;
  const dy = haciaY - caja.y;
  const t = Math.min(
    dx === 0 ? Infinity : caja.ancho / Math.abs(dx),
    dy === 0 ? Infinity : caja.alto / Math.abs(dy)
  );
  return { x: caja.x + dx * Math.min(t, 1), y: caja.y + dy * Math.min(t, 1) };
}

// Devuelve los nombres de los puntos unidos a uno
function obtenerVecinos(nombre) {
  return conexiones
    .filter((pareja) => pareja.includes(nombre))
    .map(([desde, hasta]) => (desde === nombre ? hasta : desde));
}

// ===== Animación de la red =====
const reducirMovimiento = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;
const AREAS = ['datos', 'nube', 'desarrollo'];
const pincel = lienzo.getContext('2d');
const inicioEntrada = performance.now();

// Limita un valor entre 0 y 1, y lo suaviza para que frene al final
const limitar = (valor) => Math.min(Math.max(valor, 0), 1);
const suavizar = (avance) => 1 - Math.pow(1 - avance, 3);

// Cuándo empieza a dibujarse cada línea en la entrada (en milisegundos)
function retrasoLinea(indice, desde) {
  return desde === 'foto' ? 0 : 520 + indice * 45;
}

// Cada punto aparece cuando le llega su primera línea
const retrasoPunto = {};
conexiones.forEach(([desde, hasta], indice) => {
  const llegada = retrasoLinea(indice, desde) + 380;
  retrasoPunto[hasta] = Math.min(retrasoPunto[hasta] ?? Infinity, llegada);
});

// Ajusta el tamaño real del lienzo a la pantalla (nítido en pantallas retina)
function ajustarLienzo() {
  const escala = window.devicePixelRatio || 1;
  lienzo.width = red.clientWidth * escala;
  lienzo.height = red.clientHeight * escala;
  pincel.setTransform(escala, 0, 0, escala, 0, 0);
}

// Mueve y hace aparecer los puntos
function moverPuntos(tiempo, desdeInicio) {
  nodos.forEach((nodo, indice) => {
    const id = nodo.dataset.nodo;
    const avance = suavizar(limitar((desdeInicio - retrasoPunto[id]) / 420));
    nodo.style.opacity = avance;
    nodo.style.scale = 0.85 + 0.15 * avance;

    if (!reducirMovimiento) {
      const ciclo = tiempo / 1000 + indice * 1.7;
      const amplitud = AREAS.includes(id) ? 2 : 3.5;
      nodo.style.translate = `${Math.sin(ciclo * 0.9) * amplitud}px ${Math.cos(ciclo * 0.7) * amplitud}px`;
    }
  });
}

// Dibuja las líneas y las luces que viajan por ellas
function dibujar(tiempo) {
  const desdeInicio = reducirMovimiento ? Infinity : tiempo - inicioEntrada;
  moverPuntos(tiempo, desdeInicio);

  pincel.clearRect(0, 0, lienzo.width, lienzo.height);
  const acento = leerColor('--color-acento').trim();
  const linea = leerColor('--color-linea').trim();

  conexiones.forEach(([desde, hasta], indice) => {
    const encendida = desde === activo || hasta === activo;
    const cajaA = obtenerCaja(buscarPunto(desde));
    const cajaB = obtenerCaja(buscarPunto(hasta));
    const a = puntoEnBorde(cajaA, cajaB.x, cajaB.y);
    const b = puntoEnBorde(cajaB, cajaA.x, cajaA.y);

    const avance = suavizar(
      limitar((desdeInicio - retrasoLinea(indice, desde)) / 480)
    );
    if (avance === 0) return;

    pincel.strokeStyle = encendida ? acento : linea;
    pincel.lineWidth = encendida ? 2.5 : 1.5;
    pincel.beginPath();
    pincel.moveTo(a.x, a.y);
    pincel.lineTo(a.x + (b.x - a.x) * avance, a.y + (b.y - a.y) * avance);
    pincel.stroke();

    // Luz que viaja de adentro hacia afuera: un halo grande y transparente con un punto brillante encima
    if (!reducirMovimiento && avance === 1) {
      const periodo = encendida ? 1400 : 2600;
      const recorrido = (tiempo / periodo + indice * 0.37) % 1;
      const x = a.x + (b.x - a.x) * recorrido;
      const y = a.y + (b.y - a.y) * recorrido;
      const radio = encendida ? 3.2 : 2.2;
      const brillo = Math.sin(recorrido * Math.PI) * (encendida ? 1 : 0.75);

      pincel.fillStyle = acento;
      pincel.globalAlpha = brillo * 0.25;
      pincel.beginPath();
      pincel.arc(x, y, radio * 2.6, 0, Math.PI * 2);
      pincel.fill();

      pincel.globalAlpha = brillo;
      pincel.beginPath();
      pincel.arc(x, y, radio, 0, Math.PI * 2);
      pincel.fill();
      pincel.globalAlpha = 1;
    }
  });
}

// Dibuja la red tal como está en este momento (lo usa también el modo claro/oscuro)
function dibujarLineas() {
  dibujar(performance.now());
}

// Vuelve a dibujar en cada cuadro de la pantalla (unas 60 veces por segundo)
function animar(tiempo) {
  dibujar(tiempo);
  requestAnimationFrame(animar);
}

// Activa un punto: cambia colores, líneas y frase
function activar(nombre) {
  activo = nombre;
  const vecinos = obtenerVecinos(nombre);

  nodos.forEach((nodo) => {
    const id = nodo.dataset.nodo;
    nodo.classList.toggle('red__nodo--activo', id === nombre);
    nodo.classList.toggle('red__nodo--cerca', vecinos.includes(id));
  });

  titulo.textContent =
    nombre === 'foto' ? '' : `${buscarPunto(nombre).textContent.trim()}: `;
  detalle.textContent = t(`red.${nombre}`);
  dibujarLineas();
}

// ===== Recorrido automático por la red =====
const ORDEN_RECORRIDO = [
  'datos', 'powerbi', 'sqlserver', 'python',
  'nube', 'azure', 'aws', 'kubernetes', 'docker',
  'desarrollo', 'javascript', 'nodejs', 'express', 'nestjs', 'postgresql', 'mongodb',
];
let paso = -1;
let pausado = false;
let reanudar;

function avanzarRecorrido() {
  if (pausado || document.hidden) return;
  paso = (paso + 1) % ORDEN_RECORRIDO.length;
  activar(ORDEN_RECORRIDO[paso]);
}

// Eventos
const foto = buscarPunto('foto');
foto.addEventListener('mouseenter', () => activar('foto'));
foto.addEventListener('click', () => activar('foto'));

nodos.forEach((nodo) => {
  const nombre = nodo.dataset.nodo;
  nodo.addEventListener('mouseenter', () => activar(nombre));
  nodo.addEventListener('focus', () => activar(nombre));
  nodo.addEventListener('click', () => activar(nombre));
});

// Mientras el visitante explora, el recorrido se pausa
red.addEventListener('mouseenter', () => {
  pausado = true;
  clearTimeout(reanudar);
});
red.addEventListener('focusin', () => (pausado = true));
red.addEventListener('mouseleave', () => {
  activar('foto');
  reanudar = setTimeout(() => (pausado = false), 2500);
});

window.addEventListener('resize', () => {
  ajustarLienzo();
  dibujarLineas();
});

ajustarLienzo();
activar('foto');

if (!reducirMovimiento) {
  requestAnimationFrame(animar);
  setInterval(avanzarRecorrido, 2800);
}

// ===== Proyectos desde GitHub =====
const USUARIO_GITHUB = 'secasospina';
const ETIQUETA = 'portafolio';

// Nombre con que se muestra cada etiqueta (topic) de GitHub
const NOMBRES_TECNOLOGIAS = {
  angular: 'Angular',
  aws: 'AWS',
  'aws-ses': 'AWS SES',
  azure: 'Azure',
  bootstrap: 'Bootstrap',
  css: 'CSS',
  docker: 'Docker',
  dom: 'DOM',
  express: 'Express',
  firebase: 'Firebase',
  firestore: 'Firestore',
  'gemini-api': 'Gemini API',
  'github-actions': 'GitHub Actions',
  'github-pages': 'GitHub Pages',
  html: 'HTML',
  javascript: 'JavaScript',
  jest: 'Jest',
  jwt: 'JWT',
  localstorage: 'LocalStorage',
  'mobile-first': 'Mobile First',
  mongodb: 'MongoDB',
  mysql: 'MySQL',
  nestjs: 'NestJS',
  nextjs: 'Next.js',
  nodejs: 'Node.js',
  pandas: 'pandas',
  postgresql: 'PostgreSQL',
  'power-bi': 'Power BI',
  prisma: 'Prisma',
  python: 'Python',
  railway: 'Railway',
  react: 'React',
  'rest-api': 'API REST',
  sass: 'Sass',
  spa: 'SPA',
  'sql-server': 'SQL Server',
  supabase: 'Supabase',
  swagger: 'Swagger',
  tailwindcss: 'Tailwind CSS',
  typescript: 'TypeScript',
  vercel: 'Vercel',
  vite: 'Vite',
  vitest: 'Vitest',
  vue: 'Vue',
};

const estadoProyectos = document.querySelector('.proyectos__estado');
const listaProyectos = document.querySelector('.proyectos__lista');
const plantilla = document.querySelector('#plantilla-proyecto');

// Convierte "Gestor_De_Tareas" en "Gestor De Tareas"
function formatearNombre(nombre) {
  return nombre
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (letra) => letra.toUpperCase());
}

// Convierte "aws-ses" en "AWS SES"; si no está en la lista, "otra-cosa" queda "Otra Cosa"
function formatearTecnologia(tema) {
  return NOMBRES_TECNOLOGIAS[tema] ?? formatearNombre(tema);
}

// Crea la tarjeta de un repositorio a partir del molde
function crearTarjeta(repo) {
  const tarjeta = plantilla.content.cloneNode(true);

  tarjeta.querySelector('.proyecto__nombre').textContent = formatearNombre(
    repo.name
  );
  // La descripción de GitHub trae los dos idiomas: "español | inglés"
  const [descripcionEs, descripcionEn = descripcionEs] = (
    repo.description ?? ''
  ).split(' | ');
  const descripcion = tarjeta.querySelector('.proyecto__descripcion');
  descripcion.dataset.es = descripcionEs.trim();
  descripcion.dataset.en = descripcionEn.trim();
  descripcion.textContent = descripcion.dataset[idiomaActual()];
  traducir(tarjeta);

  const tecnologias = tarjeta.querySelector('.proyecto__tecnologias');
  repo.topics
    .filter((tema) => tema !== ETIQUETA)
    .forEach((tema) => {
      const item = document.createElement('li');
      item.textContent = formatearTecnologia(tema);
      tecnologias.append(item);
    });

  const demo = tarjeta.querySelector('.proyecto__demo');
  if (repo.homepage) {
    demo.href = repo.homepage;
  } else {
    demo.remove();
  }

  tarjeta.querySelector('.proyecto__codigo').href = repo.html_url;
  return tarjeta;
}

// Pide los repositorios a GitHub y muestra los que tienen la etiqueta
async function cargarProyectos() {
  mostrarTexto(estadoProyectos, 'proyectos.cargando');
  try {
    const respuesta = await fetch(
      `https://api.github.com/users/${USUARIO_GITHUB}/repos?per_page=100&sort=pushed`
    );
    if (!respuesta.ok) {
      throw new Error(`GitHub respondió con el código ${respuesta.status}`);
    }

    const repos = await respuesta.json();
    const proyectos = repos.filter(
      (repo) => repo.topics.includes(ETIQUETA) && !repo.archived
    );

    proyectos.forEach((repo) => listaProyectos.append(crearTarjeta(repo)));
    mostrarTexto(estadoProyectos, '');
  } catch (error) {
    console.error(error);
    mostrarTexto(estadoProyectos, 'proyectos.error');
  }
}

cargarProyectos();

// ===== Botón de los demás cursos =====
const botonCursos = document.querySelector('.certificaciones__boton');
const otrosCursos = document.querySelector('#otros-cursos');

botonCursos.addEventListener('click', () => {
  const abierta = botonCursos.getAttribute('aria-expanded') === 'true';

  otrosCursos.hidden = abierta;
  botonCursos.setAttribute('aria-expanded', String(!abierta));
  actualizarBotonCursos();
});

// El texto del botón depende de si la lista está abierta y del idioma
function actualizarBotonCursos() {
  const abierta = botonCursos.getAttribute('aria-expanded') === 'true';
  botonCursos.textContent = t(abierta ? 'cert.verMenos' : 'cert.verMas');
}

// ===== Formulario de contacto =====
const formulario = document.querySelector('.formulario');
const botonEnviar = formulario.querySelector('.formulario__enviar');
const estadoFormulario = formulario.querySelector('.formulario__estado');

// Muestra un mensaje debajo del botón, con el color según el tipo
function mostrarEstado(clave, tipo = '') {
  mostrarTexto(estadoFormulario, clave);
  estadoFormulario.classList.toggle(
    'formulario__estado--exito',
    tipo === 'exito'
  );
  estadoFormulario.classList.toggle(
    'formulario__estado--error',
    tipo === 'error'
  );
}

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  botonEnviar.disabled = true;
  mostrarEstado('form.enviando');

  try {
    const respuesta = await fetch(formulario.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(formulario),
    });
    const resultado = await respuesta.json();

    if (!respuesta.ok || !resultado.success) {
      throw new Error(resultado.message);
    }

    formulario.reset();
    mostrarEstado('form.exito', 'exito');
  } catch (error) {
    console.error(error);
    mostrarEstado('form.error', 'error');
  } finally {
    botonEnviar.disabled = false;
  }
});

// ===== Año del pie de página =====
document.querySelector('.pie__anio').textContent = new Date().getFullYear();

// ===== Modo claro / oscuro =====
const raiz = document.documentElement;
const botonTema = document.querySelector('.tema');

function aplicarTema(tema) {
  raiz.dataset.tema = tema;
  botonTema.setAttribute(
    'aria-label',
    t(tema === 'claro' ? 'tema.aOscuro' : 'tema.aClaro')
  );
  dibujarLineas();
}

botonTema.addEventListener('click', () => {
  const nuevoTema = raiz.dataset.tema === 'claro' ? 'oscuro' : 'claro';
  aplicarTema(nuevoTema);
  localStorage.setItem('tema', nuevoTema);
});

aplicarTema(raiz.dataset.tema);

// ===== Idioma: español / inglés =====
const botonIdioma = document.querySelector('.idioma');
const textoIdioma = botonIdioma.querySelector('.idioma__texto');
const descripcionPagina = document.querySelector('meta[name="description"]');

// Traduce los elementos marcados dentro de un contenedor (la página o una tarjeta)
function traducir(contenedor) {
  contenedor.querySelectorAll('[data-i18n]').forEach((elemento) => {
    elemento.textContent = t(elemento.dataset.i18n);
  });

  // innerHTML solo con textos propios de traducciones.js, que llevan <br> o <time>
  contenedor.querySelectorAll('[data-i18n-html]').forEach((elemento) => {
    elemento.innerHTML = t(elemento.dataset.i18nHtml);
  });

  // Atributos, por ejemplo data-i18n-attr="alt:red.fotoAlt"
  contenedor.querySelectorAll('[data-i18n-attr]').forEach((elemento) => {
    const [atributo, clave] = elemento.dataset.i18nAttr.split(':');
    elemento.setAttribute(atributo, t(clave));
  });
}

// Escribe un mensaje traducido y guarda su clave, para traducirlo de nuevo
// si cambia el idioma; con una clave vacía, el elemento queda vacío
function mostrarTexto(elemento, clave) {
  if (clave) {
    elemento.dataset.i18n = clave;
    elemento.textContent = t(clave);
  } else {
    delete elemento.dataset.i18n;
    elemento.textContent = '';
  }
}

function aplicarIdioma(idioma) {
  raiz.lang = idioma;
  traducir(document);

  document.querySelectorAll('.proyecto__descripcion').forEach((descripcion) => {
    descripcion.textContent = descripcion.dataset[idioma] ?? '';
  });

  document.title = t('meta.titulo');
  descripcionPagina.content = t('meta.descripcion');
  textoIdioma.textContent = t('idioma.boton');
  botonIdioma.setAttribute('aria-label', t('idioma.etiqueta'));
  actualizarBotonCursos();
  aplicarTema(raiz.dataset.tema);
  activar(activo);
}

botonIdioma.addEventListener('click', () => {
  const nuevoIdioma = raiz.lang === 'en' ? 'es' : 'en';
  aplicarIdioma(nuevoIdioma);
  localStorage.setItem('idioma', nuevoIdioma);
});

aplicarIdioma(idiomaActual());

// ===== Sombra del menú al hacer scroll =====
const encabezado = document.querySelector('.header');

function actualizarEncabezado() {
  encabezado.classList.toggle('header--scroll', window.scrollY > 10);
}

window.addEventListener('scroll', actualizarEncabezado, { passive: true });
actualizarEncabezado();

// ===== Aparición de las secciones al hacer scroll =====
const secciones = document.querySelectorAll('main > section:not(.inicio)');
if (!reducirMovimiento) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('revelar--visible');
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  secciones.forEach((seccion) => {
    seccion.classList.add('revelar');
    observador.observe(seccion);
  });
}
