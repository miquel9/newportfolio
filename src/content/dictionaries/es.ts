import type { ProjectId } from "../site";

type KV = { k: string; v: string };
type MediaText = { label: string; alt: string };
export type ProjectText = {
  title: string;
  status: string;
  kind: string;
  summary: string;
  detail?: string;
  metrics: KV[];
  media: Record<string, MediaText>;
};

const defineProjects = (p: Record<ProjectId, ProjectText>) => p;

const es = {
  meta: {
    title: "Miquel Navarrete · Visión por computador, IA y software a medida",
    description:
      "Estudiante de Ingeniería Informática en la UPV. Construyo sistemas de visión por computador, automatizaciones con IA y aplicaciones para negocios reales.",
    ogTagline: "Visión por computador · Automatización con IA · Software a medida",
  },
  skip: "Saltar al contenido",
  nav: {
    projects: "Proyectos",
    pipeline: "Qué hago",
    about: "Sobre mí",
    contact: "Contacto",
    command: "Buscar…",
    toLight: "Cambiar a tema claro",
    toDark: "Cambiar a tema oscuro",
    language: "Idioma",
  },
  hero: {
    role: "Ingeniería Informática · UPV",
    status: "Abierto a prácticas y proyectos",
    lines: ["Hago que las", "máquinas vean", "y se muevan."],
    sub: "Visión por computador, automatización con IA y aplicaciones a medida. Software que sale de la pantalla y toca el mundo real.",
    primary: "Escríbeme",
    secondary: "Ver proyectos",
    hint: "para navegar",
  },
  feed: {
    label: "cam_01 · kinema nexus",
    live: "EN VIVO",
    tracking: "pose detectada",
    alt: "Un operador con los brazos levantados; la cámara marca hombros, codos y muñecas y muestra los ángulos 73,1 y 80,9 grados",
    joints: "articulaciones",
    elbowL: "codo izq.",
    elbowR: "codo der.",
    target: "destino",
  },
  work: {
    eyebrow: "Proyectos",
    heading: "Lo que he construido",
    sub: "Siete proyectos, de la visión por computador al hardware. Pulsa cualquiera para ver el detalle.",
    open: "Ver detalle",
    close: "Cerrar",
    stack: "Stack",
    screens: "Pantallas",
    appTheme: "Tema de la app",
    light: "Claro",
    dark: "Oscuro",
    award: "1.er premio",
    scan: "Pasa el cursor para medir",
    prev: "Anterior",
    next: "Siguiente",
  },
  projects: defineProjects({
    kinema: {
      title: "Kinema Nexus",
      status: "DAIDALONIC · en desarrollo, en equipo",
      kind: "Teleoperación de un brazo UR5 con visión por computador",
      summary:
        "Una cámara sigue el brazo del operador y el robot repite el movimiento. Detecto las articulaciones con YOLO Pose y calculo ángulos de hombro y codo.",
      detail:
        "El sistema valida cada posición antes de enviarla: limita el recorrido para que el efector nunca atraviese la mesa de trabajo. Lo validamos primero en simulación con RoboDK, a lo largo de 21 fases documentadas.",
      metrics: [
        { k: "robot", v: "UR5" },
        { k: "modelo", v: "YOLO Pose" },
        { k: "fases", v: "21" },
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
        "Pones una tarjeta de tamaño normalizado junto al objeto y la app calcula sus medidas reales, con el margen de error incluido.",
      detail:
        "En la foto de ejemplo detecta la tarjeta como referencia y mide la pieza roja: 44,1 por 28,6 mm. Todavía estoy afinando la precisión con fotos reales y preparando el reconocimiento con ML.",
      metrics: [
        { k: "ref", v: "ID-1 · 85,60×53,98" },
        { k: "pieza", v: "44,1×28,6 mm" },
        { k: "error", v: "±1,0 mm" },
      ],
      media: {
        raw: { label: "Entrada", alt: "Una tarjeta bancaria y una pieza roja sobre una mesa de madera, antes de medir" },
        annotated: { label: "Medida", alt: "La misma foto con la tarjeta marcada como referencia y la pieza medida: 44,1 por 28,6 mm" },
      },
    },
    running: {
      title: "Running la Safor",
      status: "Proyecto de la UPV · Java",
      kind: "App de escritorio para corredores",
      summary:
        "Importa rutas GPX, las dibuja sobre un mapa y calcula ritmo, desnivel y calorías. Resumen mensual con objetivos, anotaciones sobre el mapa y tema claro u oscuro.",
      metrics: [
        { k: "entrada", v: "GPX" },
        { k: "temas", v: "claro / oscuro" },
      ],
      media: {
        summary: { label: "Resumen", alt: "Resumen mensual con distancia, tiempo, desnivel, calorías y objetivo" },
        route: { label: "Ruta", alt: "Ruta GPX dibujada sobre el mapa con velocidad, desnivel y perfil de altitud" },
        maps: { label: "Mapas", alt: "Gestión de mapas descargados para usar sin conexión" },
        login: { label: "Acceso", alt: "Pantalla de inicio de sesión de la aplicación" },
      },
    },
    arcade: {
      title: "Mesa arcade",
      status: "1.er premio · Feria Tecnológica UPV 2024",
      kind: "Hardware con Arduino y C++",
      summary:
        "Una mesa de juegos con matriz de LEDs RGB y pantalla LCD. Modelé la carcasa en SketchUp, simulé el circuito en Tinkercad y la programé en C++ sobre Arduino: Snake y Tetris.",
      detail: "Proyecto de Bachillerato en el IES La Patacona, curso 2023/24.",
      metrics: [
        { k: "juegos", v: "Snake · Tetris" },
        { k: "curso", v: "2023/24" },
      ],
      media: {
        result: { label: "Resultado", alt: "Cuatro fotos de la mesa arcade terminada: pegatinas, botones laterales y pantalla de juego" },
        model: { label: "Modelado 3D", alt: "Modelo 3D de la mesa arcade hecho en SketchUp, visto desde varios lados" },
        circuit: { label: "Circuito", alt: "Esquema del circuito, tira de LEDs, pantalla LCD y cableado montado" },
      },
    },
    f1gest: {
      title: "F1Gest",
      status: "Proyecto de prácticas · UPV",
      kind: "Gestión de un campeonato de F1 en C#",
      summary:
        "Un panel de control de carrera: da de alta pilotos, los contrata en una escudería, los añade a la carrera y anota incidentes. Los comisarios los investigan y sancionan.",
      detail:
        "La lógica está separada de la interfaz en una librería de clases con Entity Framework sobre SQL Server, y la cubren pruebas de diseño de objetos para cada entidad.",
      metrics: [{ k: "capas", v: "UI · lógica · datos" }],
      media: {
        admin: { label: "Administrador", alt: "Panel de administración de F1Gest con las acciones laterales y la tabla de pilotos penalizados" },
      },
    },
    presupuestos: {
      title: "Presupuestos",
      status: "En uso · Navarrete Hnos Aluminio",
      kind: "Herramienta para una carpintería de aluminio",
      summary:
        "Calcula el precio de ventanas, correderas y persianas según las medidas, guarda clientes y saca presupuestos y facturas en PDF.",
      metrics: [{ k: "salida", v: "PDF" }],
      media: {
        quote: { label: "Presupuesto", alt: "Pantalla de un presupuesto generado con líneas de producto, medidas e importes" },
      },
    },
    noticias: {
      title: "Prensa en Telegram",
      status: "Cron · cada día a las 08:00",
      kind: "Automatización con IA",
      summary:
        "Un flujo de n8n lee varios periódicos por RSS, elimina duplicados, pide a Gemini un resumen por temas y lo envía a mi Telegram.",
      metrics: [{ k: "cron", v: "0 8 * * *" }],
      media: {
        flow: { label: "Flujo", alt: "Diagrama del flujo de n8n con nodos RSS, filtrado, Gemini y Telegram" },
      },
    },
  }),
  pipeline: {
    eyebrow: "Qué hago",
    heading: "De la cámara a la acción",
    sub: "Pienso cada proyecto como un sistema: algo que percibe, algo que decide y algo que entrega un resultado útil.",
    used: "Lo he usado en",
    stages: [
      {
        tag: "percibir",
        title: "Visión por computador",
        text: "Detectar personas, objetos y medidas en imágenes o vídeo, y convertir lo que ve la cámara en datos que un programa o un robot pueda usar.",
        proof: "Kinema Nexus, Medidor",
      },
      {
        tag: "procesar",
        title: "Automatización con IA",
        text: "Flujos que trabajan solos: recogen información, la limpian, la resumen con un modelo de lenguaje y la entregan donde la necesites.",
        proof: "Prensa en Telegram",
      },
      {
        tag: "entregar",
        title: "Aplicaciones a medida",
        text: "Herramientas web y de escritorio que resuelven un trabajo concreto de un negocio, desde la idea hasta que se usan cada día.",
        proof: "Presupuestos, Running la Safor, F1Gest",
      },
    ],
  },
  stack: {
    eyebrow: "Stack",
    heading: "Herramientas con las que trabajo",
  },
  about: {
    eyebrow: "Sobre mí",
    statement:
      "Me interesa lo que pasa cuando el software sale de la pantalla: una cámara que entiende lo que ve, un robot que repite un gesto, un flujo que trabaja solo. Y también las herramientas pequeñas que un negocio usa todos los días.",
    log: [
      { ref: "HEAD", title: "DAIDALONIC · Kinema Nexus", text: "Parte del equipo de robótica y visión que teleopera un brazo industrial UR5." },
      { ref: "en curso", title: "Ingeniería Informática, UPV", text: "Grado en la Universitat Politècnica de València." },
      { ref: "2024", title: "1.er premio · Feria Tecnológica UPV", text: "Una mesa arcade con Arduino y C++: Snake, Tetris y matriz de LEDs RGB, con la carcasa modelada en 3D." },
    ],
  },
  contact: {
    eyebrow: "Contacto",
    heading: "¿Tienes algo en mente?",
    sub: "Cuéntame qué necesitas y te respondo.",
    copy: "Copiar correo",
    copied: "Copiado",
    legend: "Sobre qué quieres hablar",
    topics: ["Proyecto de software", "Automatización con IA", "Visión o robótica", "Prácticas o trabajo"],
    nameLabel: "Tu nombre",
    namePh: "Cómo te llamas",
    msgLabel: "Mensaje",
    msgPh: "Qué necesitas y para cuándo",
    help: "Se abrirá tu aplicación de correo con el mensaje listo.",
    error: "Cuéntame un poco más, con unas pocas frases basta.",
    send: "Enviar mensaje",
  },
  cmd: {
    title: "Paleta de comandos",
    placeholder: "Escribe un comando o busca…",
    empty: "Sin resultados",
    groups: { nav: "Navegar", projects: "Proyectos", actions: "Acciones", links: "Enlaces" },
    home: "Inicio",
    copyEmail: "Copiar correo",
    copied: "Correo copiado",
    toggleTheme: "Cambiar tema",
    switchLang: "Cambiar idioma:",
    write: "Escribir un correo",
    hints: { move: "moverse", open: "abrir", close: "cerrar" },
  },
  telemetry: { section: "sección", scroll: "scroll", local: "VLC" },
  footer: {
    rights: "Todos los derechos reservados",
    built: "Next.js · desplegado en Vercel",
    top: "Volver arriba",
  },
  notFound: { title: "Esta ruta no existe", text: "La señal se ha perdido por el camino.", back: "Volver al inicio" },
};

export type Dict = typeof es;
export default es;
