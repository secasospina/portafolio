# SebasCastaño.dev

Portafolio personal de **Sebastián Castaño Ospina**, ingeniero de sistemas y desarrollador full stack en Colombia. Reúne mi experiencia, proyectos, formación y certificaciones, y conecta tres áreas: desarrollo, nube y datos.

**Sitio:** [sebascastano.dev](https://sebascastano.dev) _(próximamente)_

![Vista previa del portafolio](assets/img/vista-previa.png)

## Características

- **Red de habilidades animada:** muestra cómo se conectan mis áreas (datos, nube y desarrollo) con las tecnologías que uso. Se dibuja en un `<canvas>`, recorre los puntos sola y se pausa cuando el visitante la explora con el mouse o el teclado.
- **Proyectos automáticos desde GitHub:** la sección de proyectos consulta la API de GitHub y muestra los repositorios que tienen la etiqueta (topic) `portafolio`.
- **Modo claro y oscuro:** respeta la preferencia del sistema, recuerda la elección del visitante y evita el parpadeo al cargar.
- **Líneas de tiempo** para la experiencia y la formación, con aparición en cascada y una luz que recorre la línea.
- **Formulario de contacto** que envía los mensajes a mi correo con [Web3Forms](https://web3forms.com), sin recargar la página.
- **Diseño adaptable** a computador, tableta y celular.
- **Accesibilidad:** HTML semántico, navegación con teclado, textos para lectores de pantalla y respeto por la opción "reducir movimiento" del sistema.

## Tecnologías

- HTML5 semántico
- CSS3: variables, Flexbox, Grid, animaciones y diseño adaptable, con nombres de clases en [BEM](https://getbem.com)
- JavaScript (sin frameworks): Canvas 2D, Fetch API, `IntersectionObserver` y `localStorage`
- [API de GitHub](https://docs.github.com/es/rest) y [Web3Forms](https://web3forms.com)

## Estructura

```
portafolio/
├── index.html          # Estructura y contenido del sitio
├── css/
│   └── styles.css      # Estilos, modo claro/oscuro y animaciones
├── js/
│   └── main.js         # Red animada, proyectos, formulario, tema y efectos
└── assets/
    └── img/            # Logo, foto, íconos y vista previa para redes
```

## Cómo verlo en tu computador

1. Clona el repositorio:

   ```bash
   git clone https://github.com/secasospina/portafolio.git
   ```

2. Abre la carpeta en VS Code y ejecuta `index.html` con la extensión **Live Server**.

No necesita instalar dependencias ni compilar nada.

## Cómo agregar un proyecto

1. En GitHub, abre el repositorio del proyecto.
2. En **About** (el engranaje), agrega la etiqueta `portafolio` y las tecnologías que usa (por ejemplo `react`, `nodejs`).
3. Si el proyecto está publicado, pon su enlace en **Website** para que aparezca el botón "Ver demo".

El proyecto aparece en el portafolio automáticamente.

## Contacto

- Correo: [ing.csebas@gmail.com](mailto:ing.csebas@gmail.com)
- LinkedIn: [linkedin.com/in/sebastiancastanoo](https://www.linkedin.com/in/sebastiancastanoo/)
- GitHub: [github.com/secasospina](https://github.com/secasospina)
