// ===== Textos del sitio en español e inglés =====
// Cada clave se usa en el HTML con data-i18n="clave" (o data-i18n-html si lleva etiquetas)
// y en el JavaScript con t('clave').

const TEXTOS = {
  es: {
    // Página
    'meta.titulo': 'Sebastián Castaño Ospina | Ingeniero de Sistemas',
    'meta.descripcion':
      'Ingeniero de sistemas y desarrollador full stack en Colombia. Conecto desarrollo, nube y datos para convertir procesos en herramientas útiles.',

    // Encabezado
    'nav.etiqueta': 'Principal',
    'nav.sobreMi': 'Sobre mí',
    'nav.proyectos': 'Proyectos',
    'nav.experiencia': 'Experiencia',
    'nav.formacion': 'Formación',
    'nav.certificaciones': 'Certificaciones',
    'nav.contacto': 'Contacto',
    'idioma.boton': 'EN',
    'idioma.etiqueta': 'Cambiar a inglés',
    'tema.aClaro': 'Activar modo claro',
    'tema.aOscuro': 'Activar modo oscuro',

    // Portada
    'inicio.cargos':
      'Ingeniero de Sistemas<br />Desarrollador Full Stack<br />Máster en Visual Analytics y Big Data (en curso)',
    'inicio.frase':
      'Conecto desarrollo, nube y datos para convertir procesos en herramientas útiles.',
    'inicio.verProyectos': 'Ver proyectos',
    'inicio.contactame': 'Contáctame',
    'red.fotoAlt': 'Foto de Sebastián Castaño Ospina',
    'red.nodoDatos': 'Datos',
    'red.nodoNube': 'Nube',
    'red.nodoDesarrollo': 'Desarrollo',

    // Frases de la red (una por punto)
    'red.foto':
      'Uno datos, nube y desarrollo para construir soluciones completas. Pasa por cada punto para conocer más.',
    'red.datos':
      'Convierto información en indicadores y análisis que apoyan la toma de decisiones.',
    'red.nube': 'Administro recursos y despliego aplicaciones en entornos cloud.',
    'red.desarrollo':
      'Construyo aplicaciones web completas, desde la base de datos hasta la interfaz.',
    'red.powerbi':
      'Modelado de datos y tableros interactivos para el seguimiento de indicadores.',
    'red.sqlserver':
      'Consultas, administración y optimización de bases de datos relacionales.',
    'red.python':
      'Análisis, limpieza y visualización de datos, y apoyo en el desarrollo de soluciones.',
    'red.postgresql':
      'Diseño de bases de datos relacionales, consultas y relaciones entre tablas.',
    'red.azure':
      'Administración de recursos en la nube y gestión de proyectos con Azure DevOps.',
    'red.aws': 'Fundamentos de cómputo, almacenamiento y servicios en la nube.',
    'red.kubernetes': 'Despliegue y orquestación de aplicaciones en contenedores.',
    'red.docker':
      'Contenedores para empaquetar y desplegar aplicaciones de forma consistente.',
    'red.javascript': 'Lógica e interactividad en el navegador y en el servidor.',
    'red.nodejs': 'Desarrollo de backend y APIs con JavaScript.',
    'red.nestjs': 'APIs con arquitectura modular y TypeScript.',
    'red.express': 'APIs REST con rutas, validaciones y manejo de errores.',
    'red.mongodb':
      'Bases de datos NoSQL orientadas a documentos para aplicaciones web.',

    // Sobre mí
    'sobreMi.titulo': 'Sobre mí',
    'sobreMi.p1':
      'Soy ingeniero de sistemas y computación, con experiencia en análisis de datos con Power BI y SQL Server, recursos en Microsoft Azure y gestión de servicios de TI en empresas del sector eléctrico como ISA y XM.',
    'sobreMi.p2':
      'Desarrollo aplicaciones web con JavaScript, Node.js, Express y PostgreSQL, y trabajo con metodologías ágiles como Scrum y Kanban.',
    'sobreMi.p3':
      'Actualmente curso un máster en Visual Analytics y Big Data para unir desarrollo, nube y datos en soluciones útiles.',
    'sobreMi.ubicacion': 'Ubicación',
    'sobreMi.idiomas': 'Idiomas',
    'sobreMi.idiomasValor': 'Español nativo, inglés B2',
    'sobreMi.modalidad': 'Modalidad',
    'sobreMi.modalidadValor': 'Remoto, híbrido o presencial',

    // Proyectos
    'proyectos.titulo': 'Proyectos',
    'proyectos.cargando': 'Cargando proyectos…',
    'proyectos.error':
      'No se pudieron cargar los proyectos en este momento. Puedes verlos en GitHub.',
    'proyectos.mas': 'Ver todo mi trabajo en GitHub',
    'proyecto.demo': 'Ver demo',
    'proyecto.codigo': 'Ver código',

    // Experiencia
    'experiencia.titulo': 'Experiencia',
    'exp1.fecha': '<time datetime="2025-09">Sep. 2025</time> – hoy',
    'exp1.empresa': 'Alcaldía de La Virginia',
    'exp1.cargo': 'Administrador de plataformas de tránsito y movilidad',
    'exp1.logro1':
      'Administro y doy soporte a SIMIT, QITS, SINST-VIGIA 2 y Sistema Gestor, y valido la calidad de sus datos.',
    'exp1.logro2':
      'Creé una herramienta con dashboard para registrar y analizar la accidentalidad del municipio.',
    'exp1.logro3':
      'Controlo la asignación de comparendos y analizo los datos de recaudo.',
    'exp2.fecha': '<time datetime="2025-03">Mar. 2025</time> – hoy',
    'exp2.cargo': 'Enlace territorial del programa PIC',
    'exp2.logro1':
      'Coordino la operación del programa en La Virginia entre la universidad, las entidades municipales y los estudiantes.',
    'exp2.logro2':
      'Hago seguimiento a actividades, cronogramas y compromisos para cumplir los objetivos del programa.',
    'exp3.fecha':
      '<time datetime="2023-10">Oct. 2023</time> – <time datetime="2024-10">oct. 2024</time>',
    'exp3.cargo': 'Profesional en desarrollo',
    'exp3.logro1':
      'Gestioné proyectos técnicos de distinta complejidad, incluidas iniciativas del nodo LATAM.',
    'exp3.logro2':
      'Atendí la mesa de ayuda en ServiceNow, cumpliendo acuerdos de nivel de servicio (SLA y OLA).',
    'exp3.logro3':
      'Trabajé con proveedores y equipos internos para alinear las soluciones técnicas con los objetivos de la empresa.',
    'exp4.fecha':
      '<time datetime="2023-01">Ene.</time> – <time datetime="2023-07">jul. 2023</time>',
    'exp4.cargo': 'Practicante',
    'exp4.logro1':
      'Creé y mantuve tableros en Power BI para apoyar la toma de decisiones.',
    'exp4.logro2': 'Consulté y administré datos en SQL Server.',
    'exp4.logro3':
      'Gestioné recursos en Azure y seguí proyectos con Azure DevOps.',

    // Formación
    'formacion.titulo': 'Formación',
    'formacion.enCurso': 'En curso',
    'est1.tipo': 'Técnico',
    'est1.nombre': 'Técnico en Programación de Software',
    'est2.tipo': 'Idiomas',
    'est2.nombre': 'Certificado de aptitud ocupacional en inglés, nivel B2',
    'est3.tipo': 'Pregrado',
    'est3.nombre': 'Ingeniería de Sistemas y Computación',
    'est4.tipo': 'Posgrado',
    'est4.nombre': 'Máster en Visual Analytics y Big Data',

    // Certificaciones
    'cert.titulo': 'Certificaciones y cursos',
    'cert.grupoDatos': 'Datos',
    'cert.grupoNube': 'Nube y desarrollo',
    'cert.grupoGestion': 'Gestión y transformación digital',
    'cert.powerbi': 'Diplomado en Power BI',
    'cert.python': 'Python para data science y big data',
    'cert.node': 'Node.js: RestServer con Clean Architecture',
    'cert.proyectos': 'Formulación y evaluación de proyectos complejos',
    'cert.verMas': 'Ver los demás cursos',
    'cert.verMenos': 'Ocultar los demás cursos',
    'cert.aws': 'Introducción a AWS, Platzi',
    'cert.analisis': 'Análisis de datos con Power BI, Platzi',
    'cert.azure': 'Infraestructura en Azure (AZ-305), LinkedIn Learning',
    'cert.docker': 'Microservicios con Docker, LinkedIn Learning',
    'cert.spring': 'Spring Boot esencial, LinkedIn Learning',
    'cert.ciber': 'Fundamentos de la ciberseguridad, LinkedIn Learning',

    // Contacto
    'contacto.titulo': 'Contacto',
    'contacto.texto':
      '¿Tienes una vacante, un proyecto o una pregunta? Escríbeme y te respondo pronto.',
    'form.nombre': 'Nombre',
    'form.correo': 'Correo',
    'form.mensaje': 'Mensaje',
    'form.enviar': 'Enviar mensaje',
    'form.enviando': 'Enviando…',
    'form.exito': '¡Mensaje enviado! Te responderé pronto.',
    'form.error':
      'No se pudo enviar el mensaje. Intenta de nuevo o escríbeme a ing.csebas@gmail.com.',

    // Pie de página
    'pie.arriba': 'Volver arriba ↑',
  },

  en: {
    // Page
    'meta.titulo': 'Sebastián Castaño Ospina | Systems Engineer',
    'meta.descripcion':
      'Systems engineer and full stack developer in Colombia. I connect development, cloud and data to turn processes into useful tools.',

    // Header
    'nav.etiqueta': 'Main',
    'nav.sobreMi': 'About me',
    'nav.proyectos': 'Projects',
    'nav.experiencia': 'Experience',
    'nav.formacion': 'Education',
    'nav.certificaciones': 'Certifications',
    'nav.contacto': 'Contact',
    'idioma.boton': 'ES',
    'idioma.etiqueta': 'Switch to Spanish',
    'tema.aClaro': 'Switch to light mode',
    'tema.aOscuro': 'Switch to dark mode',

    // Hero
    'inicio.cargos':
      'Systems Engineer<br />Full Stack Developer<br />Master’s in Visual Analytics and Big Data (in progress)',
    'inicio.frase':
      'I connect development, cloud and data to turn processes into useful tools.',
    'inicio.verProyectos': 'View projects',
    'inicio.contactame': 'Contact me',
    'red.fotoAlt': 'Photo of Sebastián Castaño Ospina',
    'red.nodoDatos': 'Data',
    'red.nodoNube': 'Cloud',
    'red.nodoDesarrollo': 'Development',

    // Network phrases (one per point)
    'red.foto':
      'I bring together data, cloud and development to build complete solutions. Hover over each point to learn more.',
    'red.datos': 'I turn information into metrics and analysis that support decision-making.',
    'red.nube': 'I manage resources and deploy applications in cloud environments.',
    'red.desarrollo':
      'I build complete web applications, from the database to the interface.',
    'red.powerbi': 'Data modeling and interactive dashboards to track key metrics.',
    'red.sqlserver': 'Queries, administration and optimization of relational databases.',
    'red.python':
      'Data analysis, cleaning and visualization, and support in building solutions.',
    'red.postgresql': 'Relational database design, queries and table relationships.',
    'red.azure': 'Cloud resource management and project tracking with Azure DevOps.',
    'red.aws': 'Fundamentals of cloud computing, storage and services.',
    'red.kubernetes': 'Deployment and orchestration of containerized applications.',
    'red.docker': 'Containers to package and deploy applications consistently.',
    'red.javascript': 'Logic and interactivity in the browser and on the server.',
    'red.nodejs': 'Backend and API development with JavaScript.',
    'red.nestjs': 'APIs with a modular architecture and TypeScript.',
    'red.express': 'REST APIs with routes, validation and error handling.',
    'red.mongodb': 'Document-oriented NoSQL databases for web applications.',

    // About me
    'sobreMi.titulo': 'About me',
    'sobreMi.p1':
      'I am a systems and computer engineer with experience in data analysis with Power BI and SQL Server, Microsoft Azure resources and IT service management at energy sector companies such as ISA and XM.',
    'sobreMi.p2':
      'I build web applications with JavaScript, Node.js, Express and PostgreSQL, and I work with agile methodologies such as Scrum and Kanban.',
    'sobreMi.p3':
      'I am currently pursuing a master’s degree in Visual Analytics and Big Data to bring development, cloud and data together into useful solutions.',
    'sobreMi.ubicacion': 'Location',
    'sobreMi.idiomas': 'Languages',
    'sobreMi.idiomasValor': 'Spanish (native), English (B2)',
    'sobreMi.modalidad': 'Work mode',
    'sobreMi.modalidadValor': 'Remote, hybrid or on-site',

    // Projects
    'proyectos.titulo': 'Projects',
    'proyectos.cargando': 'Loading projects…',
    'proyectos.error':
      'The projects could not be loaded right now. You can see them on GitHub.',
    'proyectos.mas': 'See all my work on GitHub',
    'proyecto.demo': 'View demo',
    'proyecto.codigo': 'View code',

    // Experience
    'experiencia.titulo': 'Experience',
    'exp1.fecha': '<time datetime="2025-09">Sep 2025</time> – Present',
    'exp1.empresa': 'Mayor’s Office of La Virginia',
    'exp1.cargo': 'Traffic and Mobility Platforms Administrator',
    'exp1.logro1':
      'I manage and support SIMIT, QITS, SINST-VIGIA 2 and Sistema Gestor, and validate their data quality.',
    'exp1.logro2':
      'I built a dashboard tool to record and analyze traffic accidents in the municipality.',
    'exp1.logro3':
      'I oversee the assignment of traffic tickets and analyze collection data.',
    'exp2.fecha': '<time datetime="2025-03">Mar 2025</time> – Present',
    'exp2.cargo': 'Territorial Liaison, PIC Program',
    'exp2.logro1':
      'I coordinate the program’s operation in La Virginia between the university, municipal entities and students.',
    'exp2.logro2':
      'I track activities, schedules and commitments to meet the program’s goals.',
    'exp3.fecha':
      '<time datetime="2023-10">Oct 2023</time> – <time datetime="2024-10">Oct 2024</time>',
    'exp3.cargo': 'Development Professional',
    'exp3.logro1':
      'Managed technical projects of varying complexity, including initiatives for the LATAM hub.',
    'exp3.logro2':
      'Handled the ServiceNow help desk, meeting service level agreements (SLA and OLA).',
    'exp3.logro3':
      'Worked with vendors and internal teams to align technical solutions with company goals.',
    'exp4.fecha':
      '<time datetime="2023-01">Jan</time> – <time datetime="2023-07">Jul 2023</time>',
    'exp4.cargo': 'Intern',
    'exp4.logro1': 'Built and maintained Power BI dashboards to support decision-making.',
    'exp4.logro2': 'Queried and managed data in SQL Server.',
    'exp4.logro3': 'Managed Azure resources and tracked projects with Azure DevOps.',

    // Education
    'formacion.titulo': 'Education',
    'formacion.enCurso': 'In progress',
    'est1.tipo': 'Technical degree',
    'est1.nombre': 'Software Programming Technician',
    'est2.tipo': 'Languages',
    'est2.nombre': 'Occupational Aptitude Certificate in English, B2 level',
    'est3.tipo': 'Bachelor’s degree',
    'est3.nombre': 'Systems and Computer Engineering',
    'est4.tipo': 'Master’s degree',
    'est4.nombre': 'Master’s in Visual Analytics and Big Data',

    // Certifications
    'cert.titulo': 'Certifications and courses',
    'cert.grupoDatos': 'Data',
    'cert.grupoNube': 'Cloud and development',
    'cert.grupoGestion': 'Management and digital transformation',
    'cert.powerbi': 'Power BI Diploma',
    'cert.python': 'Python for Data Science and Big Data',
    'cert.node': 'Node.js: RestServer with Clean Architecture',
    'cert.proyectos': 'Formulation and Evaluation of Complex Projects',
    'cert.verMas': 'See other courses',
    'cert.verMenos': 'Hide other courses',
    'cert.aws': 'Introduction to AWS, Platzi',
    'cert.analisis': 'Data Analysis with Power BI, Platzi',
    'cert.azure': 'Azure Infrastructure (AZ-305), LinkedIn Learning',
    'cert.docker': 'Microservices with Docker, LinkedIn Learning',
    'cert.spring': 'Spring Boot Essential, LinkedIn Learning',
    'cert.ciber': 'Cybersecurity Fundamentals, LinkedIn Learning',

    // Contact
    'contacto.titulo': 'Contact',
    'contacto.texto':
      'Do you have a job opening, a project or a question? Write to me and I’ll get back to you soon.',
    'form.nombre': 'Name',
    'form.correo': 'Email',
    'form.mensaje': 'Message',
    'form.enviar': 'Send message',
    'form.enviando': 'Sending…',
    'form.exito': 'Message sent! I’ll get back to you soon.',
    'form.error':
      'The message could not be sent. Please try again or write to me at ing.csebas@gmail.com.',

    // Footer
    'pie.arriba': 'Back to top ↑',
  },
};

// Idioma actual de la página: 'es' o 'en' (lo define el atributo lang del <html>)
function idiomaActual() {
  return document.documentElement.lang === 'en' ? 'en' : 'es';
}

// Devuelve el texto de una clave en el idioma actual
function t(clave) {
  return TEXTOS[idiomaActual()][clave] ?? TEXTOS.es[clave] ?? clave;
}
