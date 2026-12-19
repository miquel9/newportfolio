import type { ProjectId, StackGroupId } from "../site";

type MediaText = { label: string; alt: string };
export type ProjectText = {
  title: string;
  status: string;
  kind: string;
  summary: string;
  detail?: string;
  facts: { k: string; v: string }[];
  media: Record<string, MediaText>;
};

const defineProjects = (p: Record<ProjectId, ProjectText>) => p;

const es = {
  meta: {
    title: "Miquel Navarrete, estudiante de Ingeniería Informática",
    description:
      "Estudio Ingeniería Informática en la UPV. Aquí están mis proyectos de visión por computador, automatización con IA y aplicaciones para negocios.",
  },
  skip: "Saltar al contenido",
  nav: {
    projects: "Proyectos",
    skills: "Lo que hago",
    about: "Sobre mí",
    contact: "Contacto",
    menu: "Menú",
    toLight: "Cambiar a tema claro",
    toDark: "Cambiar a tema oscuro",
    language: "Idioma",
  },
  hero: {
    intro: "Soy Miquel, estudiante de Ingeniería Informática en la UPV.",
    lines: ["Robótica, visión", "artificial y", "desarrollo web."],
    sub: "En la carrera veo programación, redes, sistemas operativos y bases de datos; fuera de clase me centro en visión por computador y robótica. Ahora estoy en DAIDALONIC desarrollando la parte de visión de Kinema Nexus: el sistema que sigue los movimientos de una persona con una cámara y los convierte en ángulos para un brazo robótico UR5.",
    primary: "Escríbeme",
    secondary: "Ver proyectos",
  },
  feed: {
    alt: "Un operador con los brazos levantados; la cámara marca hombros, codos y muñecas y muestra los ángulos 73,1 y 80,9 grados",
    caption: "Una prueba de Kinema Nexus. YOLO Pose marca hombros, codos y muñecas, y con esos puntos calculo el ángulo que recibe el robot.",
    elbowL: "Codo izquierdo",
    elbowR: "Codo derecho",
  },
  work: {
    heading: "Proyectos",
    moreHeading: "Otros proyectos",
    moreSub: "Más pequeños: uno de clase y dos que se usan cada día.",
    open: "Ver detalle",
    close: "Cerrar",
    stack: "Hecho con",
    screens: "Pantallas",
    appTheme: "Tema de la app",
    light: "Claro",
    dark: "Oscuro",
    scan: "Pasa el cursor para medir",
    prev: "Proyecto anterior",
    next: "Siguiente",
  },
  projects: defineProjects({
    kinema: {
      title: "Kinema Nexus",
      status: "DAIDALONIC, en desarrollo y en equipo",
      kind: "Teleoperación de un brazo UR5 con visión por computador",
      summary:
        "Una cámara sigue el brazo del operador y el robot repite el movimiento. Detecto las articulaciones con YOLO Pose y calculo los ángulos de hombro y codo.",
      detail:
        "Antes de mandar una posición al robot, el sistema la comprueba y limita el recorrido para que el efector nunca atraviese la mesa. Lo probamos primero en simulación con RoboDK, en 21 fases documentadas.",
      facts: [
        { k: "Robot", v: "UR5" },
        { k: "Detección", v: "YOLO Pose" },
        { k: "Fases en simulación", v: "21" },
      ],
      media: {
        live: { label: "En vivo", alt: "Un operador con los brazos levantados; la cámara marca hombros, codos y muñecas con sus ángulos" },
        calib: { label: "Calibración", alt: "Pantalla de calibración con las indicaciones para colocarse frente a la cámara" },
      },
    },
    medidor: {
      title: "Medidor",
      status: "Prototipo en desarrollo",
      kind: "App Android que mide objetos con la cámara",
      summary:
        "Pones una tarjeta normal al lado del objeto y la app saca sus medidas reales, con el margen de error.",
      detail:
        "En la foto de ejemplo usa la tarjeta como referencia y mide la pieza roja: 44,1 por 28,6 mm. Sigo afinando la precisión con fotos reales y preparando el reconocimiento con ML.",
      facts: [
        { k: "Referencia", v: "Tarjeta ID-1, 85,60 × 53,98 mm" },
        { k: "Pieza medida", v: "44,1 × 28,6 mm" },
        { k: "Margen", v: "± 1,0 mm" },
      ],
      media: {
        raw: { label: "Foto original", alt: "Una tarjeta bancaria y una pieza roja sobre una mesa de madera, antes de medir" },
        annotated: { label: "Medida", alt: "La misma foto con la tarjeta marcada como referencia y la pieza medida: 44,1 por 28,6 mm" },
      },
    },
    running: {
      title: "Running la Safor",
      status: "Proyecto de la UPV",
      kind: "App de escritorio en Java para corredores",
      summary:
        "Importa rutas GPX, las pinta sobre un mapa y calcula ritmo, desnivel y calorías. Tiene un resumen mensual con objetivos, notas sobre el mapa y tema claro u oscuro.",
      facts: [{ k: "Formato de rutas", v: "GPX" }],
      media: {
        summary: { label: "Resumen", alt: "Resumen mensual con distancia, tiempo, desnivel, calorías y objetivo" },
        route: { label: "Ruta", alt: "Ruta GPX dibujada sobre el mapa con velocidad, desnivel y perfil de altitud" },
        maps: { label: "Mapas", alt: "Gestión de mapas descargados para usar sin conexión" },
        login: { label: "Acceso", alt: "Pantalla de inicio de sesión de la aplicación" },
      },
    },
    arcade: {
      title: "Mesa arcade",
      status: "Primer premio en la Feria Tecnológica UPV 2024",
      kind: "Hardware con Arduino y C++",
      summary:
        "Una mesa de juegos con una matriz de LEDs RGB y una pantalla LCD. Modelé la carcasa en SketchUp, simulé el circuito en Tinkercad y programé el Snake y el Tetris en C++.",
      detail: "La hice en el Bachillerato, en el IES La Patacona, curso 2023/24.",
      facts: [{ k: "Juegos", v: "Snake y Tetris" }],
      media: {
        result: { label: "Terminada", alt: "Cuatro fotos de la mesa arcade terminada: pegatinas, botones laterales y pantalla de juego" },
        model: { label: "Modelo 3D", alt: "Modelo 3D de la mesa arcade hecho en SketchUp, visto desde varios lados" },
        circuit: { label: "Circuito", alt: "Esquema del circuito, tira de LEDs, pantalla LCD y cableado montado" },
      },
    },
    f1gest: {
      title: "F1Gest",
      status: "Prácticas de la UPV",
      kind: "Gestión de un campeonato de F1 en C#",
      summary:
        "Un panel de control de carrera: das de alta pilotos, los fichas en una escudería, los metes en la carrera y apuntas los incidentes para que los comisarios los sancionen.",
      detail:
        "La lógica va en una librería de clases aparte, con Entity Framework sobre SQL Server, y cada entidad tiene sus pruebas.",
      facts: [],
      media: {
        admin: { label: "Administrador", alt: "Panel de administración de F1Gest con las acciones laterales y la tabla de pilotos penalizados" },
      },
    },
    presupuestos: {
      title: "Presupuestos",
      status: "En uso en Navarrete Hnos Aluminio",
      kind: "Herramienta para una carpintería de aluminio",
      summary:
        "Calcula el precio de ventanas, correderas y persianas a partir de las medidas, guarda los clientes y saca presupuestos y facturas en PDF.",
      facts: [],
      media: {
        quote: { label: "Presupuesto", alt: "Pantalla de un presupuesto generado con líneas de producto, medidas e importes" },
      },
    },
    noticias: {
      title: "Prensa en Telegram",
      status: "Me llega cada día a las 8:00",
      kind: "Automatización con n8n y Gemini",
      summary:
        "Un flujo de n8n lee varios periódicos por RSS, quita los duplicados, le pide a Gemini un resumen por temas y me lo manda por Telegram.",
      facts: [],
      media: {
        flow: { label: "Flujo", alt: "Diagrama del flujo de n8n con nodos RSS, filtrado, Gemini y Telegram" },
      },
    },
  }),
  skills: {
    heading: "Lo que hago",
    used: "Lo he usado en",
    items: [
      {
        title: "Visión por computador",
        text: "Detectar personas, objetos y medidas en fotos o vídeo, y convertir lo que ve la cámara en datos que un programa o un robot pueda usar.",
        projects: ["kinema", "medidor"] as ProjectId[],
      },
      {
        title: "Automatización con IA",
        text: "Flujos que trabajan solos: recogen información, la limpian, la resumen con un modelo de lenguaje y te la dejan donde la necesites.",
        projects: ["noticias"] as ProjectId[],
      },
      {
        title: "Aplicaciones a medida",
        text: "Herramientas web y de escritorio para un trabajo concreto de un negocio, desde la primera idea hasta que se usan a diario.",
        projects: ["presupuestos", "running", "f1gest"] as ProjectId[],
      },
    ],
  },
  about: {
    heading: "Sobre mí",
    statement:
      "Me interesa lo que pasa cuando el software sale de la pantalla: una cámara que entiende lo que ve, un robot que repite un gesto, un flujo que trabaja solo. Y también las herramientas pequeñas que un negocio usa todos los días.",
    timeline: [
      { when: "Ahora", title: "DAIDALONIC, Kinema Nexus", text: "Estoy en el equipo de robótica y visión que teleopera un brazo industrial UR5." },
      { when: "En curso", title: "Grado en Ingeniería Informática", text: "Universitat Politècnica de València." },
      { when: "2024", title: "Primer premio, Feria Tecnológica UPV", text: "Con la mesa arcade de Arduino que hice en el Bachillerato." },
    ],
    stackHeading: "Con qué trabajo",
    stackGroups: {
      languages: "Lenguajes",
      vision: "Visión e IA",
      web: "Web y móvil",
      tools: "Herramientas",
    } satisfies Record<StackGroupId, string>,
  },
  contact: {
    heading: "¿Tienes algo en mente?",
    sub: "Si tienes un proyecto, una oferta de prácticas o una pregunta sobre algo de lo que hay aquí, escríbeme.",
    copy: "Copiar correo",
    copied: "Copiado",
    legend: "Sobre qué quieres hablar",
    topics: ["Proyecto de software", "Automatización con IA", "Visión o robótica", "Prácticas o trabajo"],
    nameLabel: "Tu nombre",
    namePh: "Laura García",
    msgLabel: "Mensaje",
    help: "Se abrirá tu aplicación de correo con el mensaje escrito.",
    error: "El mensaje es demasiado corto. Escribe al menos un par de frases.",
    send: "Abrir en mi correo",
  },
  cmd: {
    title: "Buscar en la web",
    placeholder: "Busca una sección, un proyecto o una acción",
    empty: "No hay nada con ese nombre",
    groups: { nav: "Secciones", projects: "Proyectos", actions: "Acciones", links: "Enlaces" },
    home: "Inicio",
    copyEmail: "Copiar correo",
    copied: "Correo copiado",
    toggleTheme: "Cambiar tema",
    switchLang: "Ver en",
    write: "Escribir un correo",
    hints: { move: "moverse", open: "abrir", close: "cerrar" },
  },
  footer: { top: "Volver arriba" },
  notFound: {
    title: "Esta página no existe",
    text: "Puede que el enlace esté mal escrito o que la haya quitado.",
    back: "Volver al inicio",
  },
};

export type Dict = typeof es;
export default es;
