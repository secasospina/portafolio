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
  ['desarrollo', 'javascript'],
  ['desarrollo', 'nodejs'],
  ['desarrollo', 'nestjs'],
  ['desarrollo', 'express'],
  ['desarrollo', 'postgresql'],
  ['desarrollo', 'mongodb'],
  ['desarrollo', 'python'],
];

// Frase que aparece al activar cada punto
const descripciones = {
  foto: 'Uno datos, nube y desarrollo para construir soluciones completas. Pasa por cada punto para conocer más.',

  // Áreas
  datos:
    'Convierto información en indicadores y análisis que apoyan la toma de decisiones.',
  nube: 'Administro recursos y despliego aplicaciones en entornos cloud.',
  desarrollo:
    'Construyo aplicaciones web completas, desde la base de datos hasta la interfaz.',

  // Datos
  powerbi:
    'Modelado de datos y tableros interactivos para el seguimiento de indicadores.',
  sqlserver:
    'Consultas, administración y optimización de bases de datos relacionales.',
  python:
    'Análisis, limpieza y visualización de datos, y apoyo en el desarrollo de soluciones.',
  postgresql:
    'Diseño de bases de datos relacionales, consultas y relaciones entre tablas.',

  // Nube
  azure:
    'Administración de recursos en la nube y gestión de proyectos con Azure DevOps.',
  aws: 'Fundamentos de cómputo, almacenamiento y servicios en la nube.',
  kubernetes: 'Despliegue y orquestación de aplicaciones en contenedores.',

  // Desarrollo
  javascript: 'Lógica e interactividad en el navegador y en el servidor.',
  nodejs: 'Desarrollo de backend y APIs con JavaScript.',
  nestjs: 'APIs con arquitectura modular y TypeScript.',
  express: 'APIs REST con rutas, validaciones y manejo de errores.',
  mongodb:
    'Bases de datos NoSQL orientadas a documentos para aplicaciones web.',
};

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

// Calcula el centro de un elemento, medido desde la esquina de la red
function obtenerCentro(elemento) {
  const caja = elemento.getBoundingClientRect();
  const base = red.getBoundingClientRect();
  return {
    x: caja.left + caja.width / 2 - base.left,
    y: caja.top + caja.height / 2 - base.top,
  };
}

// Devuelve los nombres de los puntos unidos a uno
function obtenerVecinos(nombre) {
  return conexiones
    .filter((pareja) => pareja.includes(nombre))
    .map(([desde, hasta]) => (desde === nombre ? hasta : desde));
}

// Dibuja todas las líneas; las del punto activo, en turquesa
function dibujarLineas() {
  const escala = window.devicePixelRatio || 1;
  lienzo.width = red.clientWidth * escala;
  lienzo.height = red.clientHeight * escala;

  const pincel = lienzo.getContext('2d');
  pincel.scale(escala, escala);

  conexiones.forEach(([desde, hasta]) => {
    const encendida = desde === activo || hasta === activo;
    const inicio = obtenerCentro(buscarPunto(desde));
    const fin = obtenerCentro(buscarPunto(hasta));

    pincel.strokeStyle = leerColor(
      encendida ? '--color-acento' : '--color-linea'
    );
    pincel.lineWidth = encendida ? 2.5 : 1.5;
    pincel.beginPath();
    pincel.moveTo(inicio.x, inicio.y);
    pincel.lineTo(fin.x, fin.y);
    pincel.stroke();
  });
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
  detalle.textContent = descripciones[nombre];
  dibujarLineas();
}

const foto = buscarPunto('foto');
foto.addEventListener('mouseenter', () => activar('foto'));
foto.addEventListener('click', () => activar('foto'));

// Eventos
nodos.forEach((nodo) => {
  const nombre = nodo.dataset.nodo;
  nodo.addEventListener('mouseenter', () => activar(nombre));
  nodo.addEventListener('focus', () => activar(nombre));
  nodo.addEventListener('click', () => activar(nombre));
});

red.addEventListener('mouseleave', () => activar('foto'));
window.addEventListener('resize', dibujarLineas);

activar('foto');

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
  tarjeta.querySelector('.proyecto__descripcion').textContent =
    repo.description ?? '';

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
    estadoProyectos.textContent = '';
  } catch (error) {
    console.error(error);
    estadoProyectos.textContent =
      'No se pudieron cargar los proyectos en este momento. Puedes verlos en GitHub.';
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
  botonCursos.textContent = abierta
    ? 'Ver los demás cursos'
    : 'Ocultar los demás cursos';
});

// ===== Formulario de contacto =====
const formulario = document.querySelector('.formulario');
const botonEnviar = formulario.querySelector('.formulario__enviar');
const estadoFormulario = formulario.querySelector('.formulario__estado');

// Muestra un mensaje debajo del botón, con el color según el tipo
function mostrarEstado(mensaje, tipo = '') {
  estadoFormulario.textContent = mensaje;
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
  mostrarEstado('Enviando…');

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
    mostrarEstado('¡Mensaje enviado! Te responderé pronto.', 'exito');
  } catch (error) {
    console.error(error);
    mostrarEstado(
      'No se pudo enviar el mensaje. Intenta de nuevo o escríbeme a ing.csebas@gmail.com.',
      'error'
    );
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
    tema === 'claro' ? 'Activar modo oscuro' : 'Activar modo claro'
  );
  dibujarLineas();
}

botonTema.addEventListener('click', () => {
  const nuevoTema = raiz.dataset.tema === 'claro' ? 'oscuro' : 'claro';
  aplicarTema(nuevoTema);
  localStorage.setItem('tema', nuevoTema);
});

aplicarTema(raiz.dataset.tema);
