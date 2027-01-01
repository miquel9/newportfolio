import type { ProjectId } from "../site";

type MediaText = { label: string; alt: string };
export type ProjectText = {
  title: string;
  status: string;
  kind: string;
  /** Nombre en 3D sobre el disco */
  stage: string;
  /** Nombre en la barra inferior */
  short: string;
  headline: string;
  summary: string;
  detail?: string;
  did: string[];
  steps: { title: string; text: string }[];
  facts: { k: string; v: string }[];
  media: Record<string, MediaText>;
};

const defineProjects = (p: Record<ProjectId, ProjectText>) => p;

const es = {
  meta: {
    title: "Miquel Navarrete, estudiante de Ingeniería Informática",
    description:
      "Estudio Ingeniería Informática en la UPV. Aquí están mis proyectos de visión por computador, automatización con IA, aplicaciones a medida y robótica.",
  },
  skip: "Saltar al contenido",
  ui: {
    contacts: "Enlaces",
    language: "Idioma",
    stops: "Proyectos",
    intro: "Inicio",
    contact: "Contacto",
    did: "Qué hice",
    builtWith: "Hecho con",
    open: "Ver el proyecto",
    next: "Siguiente:",
    writeMe: "escríbeme",
    back: "Volver al inicio",
    scroll: "Baja para ver los proyectos",
    swipe: "Desliza hacia arriba",
    project: "Proyecto",
    close: "Cerrar",
    how: "Cómo funciona",
    screens: "Imágenes",
    compare: "Mueve la barra para ver la medida",
    appTheme: "Tema de la app",
    light: "Claro",
    dark: "Oscuro",
  },
  intro: {
    lead: "Estudiante de Ingeniería Informática en la UPV.",
    note: "Hago visión por computador, aplicaciones a medida y robótica. Me gusta ver funcionar fuera de la pantalla lo que programo.",
    start: "Ver proyectos",
    hint: "o baja",
    pathHeading: "Trayectoria",
    path: [
      { when: "Ahora", title: "DAIDALONIC", text: "Equipo de visión y robótica, en Kinema Nexus" },
      { when: "En curso", title: "Grado en Ingeniería Informática", text: "Universitat Politècnica de València" },
      { when: "2024", title: "Primer premio, Feria Tecnológica UPV", text: "Con la mesa arcade que hice en el Bachillerato" },
    ],
  },
  projects: defineProjects({
    kinema: {
      title: "Kinema Nexus",
      status: "DAIDALONIC, en desarrollo y en equipo",
      kind: "Teleoperación de un brazo UR5 con visión por computador",
      stage: "Kinema Nexus",
      short: "Kinema Nexus",
      headline: "Brazo UR5",
      summary:
        "Una cámara sigue el brazo del operador y el robot repite el movimiento. Detecto las articulaciones con YOLO Pose y calculo los ángulos de hombro y codo.",
      detail:
        "Antes de mandar una posición al robot, el sistema la comprueba y limita el recorrido para que el efector nunca atraviese la mesa. Lo probamos primero en simulación con RoboDK, en 21 fases documentadas.",
      did: [
        "Detectar las articulaciones del operador con YOLO Pose",
        "Calcular los ángulos de hombro y codo",
        "Comprobar cada posición antes de mandarla al robot",
        "Probarlo antes en simulación con RoboDK",
      ],
      steps: [
        { title: "La cámara ve al operador", text: "YOLO Pose encuentra hombros, codos y muñecas en la imagen." },
        { title: "Las articulaciones pasan a ángulos", text: "Con esos puntos calculo cuánto giran el hombro y el codo." },
        { title: "Se comprueba la posición", text: "El recorrido está limitado para que el efector nunca atraviese la mesa." },
        { title: "El UR5 repite el movimiento", text: "Primero en RoboDK y después con el brazo." },
      ],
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
      stage: "Medidor",
      short: "Medidor",
      headline: "± 1,0 mm",
      summary:
        "Pones una tarjeta normal al lado del objeto y la app saca sus medidas reales, con el margen de error.",
      detail:
        "En la foto de ejemplo usa la tarjeta como referencia y mide la pieza roja: 44,1 por 28,6 mm. Sigo afinando la precisión con fotos reales y preparando el reconocimiento con ML.",
      did: [
        "Usar una tarjeta normal como referencia de tamaño",
        "Sacar las medidas reales del objeto con OpenCV",
        "Dar siempre el margen de error",
        "Montar la app Android con Flutter",
      ],
      steps: [
        { title: "Pones una tarjeta al lado", text: "Todas las tarjetas ID-1 miden 85,60 × 53,98 mm, así que sirven de regla." },
        { title: "La app encuentra la tarjeta", text: "Así sabe cuántos milímetros ocupa cada píxel de la foto." },
        { title: "Mide el objeto", text: "En el ejemplo, la pieza roja: 44,1 × 28,6 mm, con ± 1,0 mm de margen." },
      ],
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
      stage: "Running la Safor",
      short: "Running",
      headline: "Rutas GPX",
      summary:
        "Importa rutas GPX, las pinta sobre un mapa y calcula ritmo, desnivel y calorías. Tiene un resumen mensual con objetivos, notas sobre el mapa y tema claro u oscuro.",
      did: [
        "Importar rutas GPX y pintarlas sobre el mapa",
        "Calcular ritmo, desnivel y calorías",
        "Resumen mensual con objetivos",
        "Mapas descargados para usar sin conexión",
        "Tema claro y oscuro",
      ],
      steps: [
        { title: "Importas la ruta", text: "Un archivo GPX, el formato que exportan los relojes y las apps de correr." },
        { title: "La ves sobre el mapa", text: "Con la velocidad, el desnivel, el perfil de altitud y tus notas." },
        { title: "Sigues el mes", text: "El resumen junta distancia, tiempo, desnivel y calorías, y lo compara con tu objetivo." },
      ],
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
      stage: "Mesa arcade",
      short: "Mesa arcade",
      headline: "1.er premio",
      summary:
        "Una mesa de juegos con una matriz de LEDs RGB y una pantalla LCD. Modelé la carcasa en SketchUp, simulé el circuito en Tinkercad y programé el Snake y el Tetris en C++.",
      detail: "La hice en el Bachillerato, en el IES La Patacona, curso 2023/24.",
      did: [
        "Modelar la carcasa en SketchUp",
        "Simular el circuito en Tinkercad",
        "Montar la matriz de LEDs, los botones y la pantalla LCD",
        "Programar el Snake y el Tetris en C++",
      ],
      steps: [
        { title: "El modelo", text: "Diseñé la carcasa en SketchUp, con hueco para los LEDs, los botones y la LCD." },
        { title: "El circuito", text: "Lo simulé en Tinkercad antes de montarlo: tiras de LEDs RGB y un Arduino." },
        { title: "Los juegos", text: "El Snake y el Tetris están escritos en C++ y se ven en la matriz." },
      ],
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
      stage: "F1Gest",
      short: "F1Gest",
      headline: "C# y SQL",
      summary:
        "Un panel de control de carrera: das de alta pilotos, los fichas en una escudería, los metes en la carrera y apuntas los incidentes para que los comisarios los sancionen.",
      detail:
        "La lógica va en una librería de clases aparte, con Entity Framework sobre SQL Server, y cada entidad tiene sus pruebas.",
      did: [
        "Alta de pilotos y fichajes por escudería",
        "Inscripción en carreras",
        "Registro de incidentes y sanciones",
        "Lógica en una librería aparte, con pruebas por entidad",
      ],
      steps: [
        { title: "Preparas la parrilla", text: "Das de alta pilotos, los fichas en una escudería y los metes en la carrera." },
        { title: "Apuntas los incidentes", text: "Lo que pasa en la carrera queda registrado." },
        { title: "Los comisarios sancionan", text: "Cada incidente puede acabar en una penalización." },
      ],
      facts: [],
      media: {
        admin: { label: "Administrador", alt: "Panel de administración de F1Gest con las acciones laterales y la tabla de pilotos penalizados" },
      },
    },
    presupuestos: {
      title: "Presupuestos",
      status: "En uso en Navarrete Hnos Aluminio",
      kind: "Herramienta para una carpintería de aluminio",
      stage: "Presupuestos",
      short: "Presupuestos",
      headline: "En uso real",
      summary:
        "Calcula el precio de ventanas, correderas y persianas a partir de las medidas, guarda los clientes y saca presupuestos y facturas en PDF.",
      did: [
        "Calcular precios a partir de las medidas",
        "Ventanas, correderas y persianas",
        "Guardar los clientes",
        "Sacar presupuestos y facturas en PDF",
      ],
      steps: [
        { title: "Eliges el producto", text: "Ventana, corredera o persiana, con sus medidas." },
        { title: "Sale el precio", text: "La herramienta lo calcula y añade la línea al presupuesto." },
        { title: "Se lo mandas al cliente", text: "En PDF, y de ahí a la factura." },
      ],
      facts: [],
      media: {
        quote: { label: "Presupuesto", alt: "Pantalla de un presupuesto generado con líneas de producto, medidas e importes" },
      },
    },
    noticias: {
      title: "Prensa en Telegram",
      status: "Me llega cada día a las 8:00",
      kind: "Automatización con n8n y Gemini",
      stage: "Prensa",
      short: "Prensa",
      headline: "8:00",
      summary:
        "Un flujo de n8n lee varios periódicos por RSS, quita los duplicados, le pide a Gemini un resumen por temas y me lo manda por Telegram.",
      did: [
        "Leer varios periódicos por RSS",
        "Quitar las noticias duplicadas",
        "Pedir a Gemini un resumen por temas",
        "Enviármelo por Telegram cada mañana",
      ],
      steps: [
        { title: "Lee los periódicos", text: "Un flujo de n8n recoge las noticias de varios RSS." },
        { title: "Limpia", text: "Quita las que están repetidas." },
        { title: "Resume", text: "Gemini las agrupa por temas." },
        { title: "Me lo manda", text: "A las 8:00 lo tengo en Telegram." },
      ],
      facts: [],
      media: {
        flow: { label: "Flujo", alt: "Diagrama del flujo de n8n con nodos RSS, filtrado, Gemini y Telegram" },
      },
    },
  }),
  contact: {
    heading: "Escríbeme",
    sub: "Por un proyecto, unas prácticas o cualquier duda sobre lo que has visto aquí. Me llega al momento.",
    name: "Tu nombre",
    reply: "Dónde te respondo",
    replyHint: "Correo, teléfono o usuario de Telegram",
    message: "Mensaje",
    send: "Enviar",
    sending: "Enviando",
    sent: "Mensaje enviado. Te respondo en cuanto lo lea.",
    another: "Escribir otro",
    missing: "Rellena los tres campos para que pueda responderte.",
    failed: "No se ha podido enviar. Prueba otra vez o escríbeme a",
  },
  notFound: {
    title: "Esta página no existe",
    text: "Puede que el enlace esté mal escrito o que la haya quitado.",
    back: "Volver al inicio",
  },
};

export type Dict = typeof es;
export default es;
