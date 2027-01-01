import type { Dict } from "./es";

const va: Dict = {
  meta: {
    title: "Miquel Navarrete, estudiant d'Enginyeria Informàtica",
    description:
      "Estudie Enginyeria Informàtica a la UPV. Ací hi ha els meus projectes de visió per computador, robòtica, automatització amb IA i aplicacions a mida.",
  },
  skip: "Saltar al contingut",
  ui: {
    contacts: "Enllaços",
    language: "Idioma",
    stops: "Projectes",
    intro: "Inici",
    contact: "Contacte",
    did: "Què vaig fer",
    builtWith: "Fet amb",
    open: "Veure el projecte",
    next: "Següent:",
    writeMe: "escriu-me",
    back: "Tornar a l'inici",
    scroll: "Baixa per a veure els projectes",
    swipe: "Llisca cap amunt",
    project: "Projecte",
    close: "Tancar",
    how: "Com funciona",
    screens: "Imatges",
    compare: "Mou la barra per a veure la mesura",
    appTheme: "Tema de l'app",
    light: "Clar",
    dark: "Fosc",
  },
  intro: {
    lead: "Estudiant d'Enginyeria Informàtica a la UPV.",
    note: "Faig visió per computador, robòtica i aplicacions a mida. M'agrada vore funcionar fora de la pantalla el que programe.",
    start: "Veure projectes",
    hint: "o baixa",
    pathHeading: "Trajectòria",
    path: [
      { when: "Ara", title: "DAIDALONIC", text: "Equip de robòtica i visió, en Kinema Nexus" },
      { when: "En curs", title: "Grau en Enginyeria Informàtica", text: "Universitat Politècnica de València" },
      { when: "2024", title: "Primer premi, Fira Tecnològica UPV", text: "Amb la taula d'arcade que vaig fer al Batxillerat" },
    ],
  },
  projects: {
    kinema: {
      title: "Kinema Nexus",
      status: "DAIDALONIC, en desenvolupament i en equip",
      kind: "Teleoperació d'un braç UR5 amb visió per computador",
      stage: "Kinema Nexus",
      short: "Kinema Nexus",
      headline: "Braç UR5",
      summary:
        "Una càmera segueix el braç de l'operador i el robot repeteix el moviment. Detecte les articulacions amb YOLO Pose i calcule els angles d'espatla i colze.",
      detail:
        "Abans d'enviar una posició al robot, el sistema la comprova i limita el recorregut perquè l'efector mai travesse la taula. El vam provar primer en simulació amb RoboDK, en 21 fases documentades.",
      did: [
        "Detectar les articulacions de l'operador amb YOLO Pose",
        "Calcular els angles de muscle i colze",
        "Comprovar cada posició abans d'enviar-la al robot",
        "Provar-ho abans en simulació amb RoboDK",
      ],
      steps: [
        { title: "La càmera veu l'operador", text: "YOLO Pose troba muscles, colzes i canells en la imatge." },
        { title: "Les articulacions passen a angles", text: "Amb eixos punts calcule quant giren el muscle i el colze." },
        { title: "Es comprova la posició", text: "El recorregut està limitat perquè l'efector mai travesse la taula." },
        { title: "L'UR5 repetix el moviment", text: "Primer en RoboDK i després amb el braç." },
      ],
      facts: [
        { k: "Robot", v: "UR5" },
        { k: "Detecció", v: "YOLO Pose" },
        { k: "Fases en simulació", v: "21" },
      ],
      media: {
        live: { label: "En directe", alt: "Un operador amb els braços alçats; la càmera marca muscles, colzes i canells amb els seus angles" },
        calib: { label: "Calibratge", alt: "Pantalla de calibratge amb les indicacions per a col·locar-se davant de la càmera" },
      },
    },
    medidor: {
      title: "Medidor",
      status: "Prototip en desenvolupament",
      kind: "App Android que mesura objectes amb la càmera",
      stage: "Medidor",
      short: "Medidor",
      headline: "± 1,0 mm",
      summary:
        "Poses una targeta normal al costat de l'objecte i l'app en trau les mesures reals, amb el marge d'error.",
      detail:
        "A la foto d'exemple fa servir la targeta com a referència i mesura la peça roja: 44,1 per 28,6 mm. Encara estic afinant la precisió amb fotos reals i preparant el reconeixement amb ML.",
      did: [
        "Usar una targeta normal com a referència de grandària",
        "Traure les mesures reals de l'objecte amb OpenCV",
        "Donar sempre el marge d'error",
        "Muntar l'app Android amb Flutter",
      ],
      steps: [
        { title: "Poses una targeta al costat", text: "Totes les targetes ID-1 mesuren 85,60 × 53,98 mm, així que servixen de regla." },
        { title: "L'app troba la targeta", text: "Així sap quants mil·límetres ocupa cada píxel de la foto." },
        { title: "Mesura l'objecte", text: "En l'exemple, la peça roja: 44,1 × 28,6 mm, amb ± 1,0 mm de marge." },
      ],
      facts: [
        { k: "Referència", v: "Targeta ID-1, 85,60 × 53,98 mm" },
        { k: "Peça mesurada", v: "44,1 × 28,6 mm" },
        { k: "Marge", v: "± 1,0 mm" },
      ],
      media: {
        raw: { label: "Foto original", alt: "Una targeta bancària i una peça roja sobre una taula de fusta, abans de mesurar" },
        annotated: { label: "Mesura", alt: "La mateixa foto amb la targeta marcada com a referència i la peça mesurada: 44,1 per 28,6 mm" },
      },
    },
    running: {
      title: "Running la Safor",
      status: "Projecte de la UPV",
      kind: "App d'escriptori en Java per a corredors",
      stage: "Running la Safor",
      short: "Running",
      headline: "Rutes GPX",
      summary:
        "Importa rutes GPX, les pinta sobre un mapa i calcula ritme, desnivell i calories. Té un resum mensual amb objectius, notes sobre el mapa i tema clar o fosc.",
      did: [
        "Importar rutes GPX i pintar-les sobre el mapa",
        "Calcular ritme, desnivell i calories",
        "Resum mensual amb objectius",
        "Mapes descarregats per a usar sense connexió",
        "Tema clar i fosc",
      ],
      steps: [
        { title: "Importes la ruta", text: "Un arxiu GPX, el format que exporten els rellotges i les apps de córrer." },
        { title: "La veus sobre el mapa", text: "Amb la velocitat, el desnivell, el perfil d'altitud i les teues notes." },
        { title: "Seguixes el mes", text: "El resum ajunta distància, temps, desnivell i calories, i ho compara amb el teu objectiu." },
      ],
      facts: [{ k: "Format de rutes", v: "GPX" }],
      media: {
        summary: { label: "Resum", alt: "Resum mensual amb distància, temps, desnivell, calories i objectiu" },
        route: { label: "Ruta", alt: "Ruta GPX dibuixada sobre el mapa amb velocitat, desnivell i perfil d'altitud" },
        maps: { label: "Mapes", alt: "Gestió de mapes descarregats per a usar sense connexió" },
        login: { label: "Accés", alt: "Pantalla d'inici de sessió de l'aplicació" },
      },
    },
    arcade: {
      title: "Taula d'arcade",
      status: "Primer premi a la Fira Tecnològica UPV 2024",
      kind: "Maquinari amb Arduino i C++",
      stage: "Taula d'arcade",
      short: "Taula arcade",
      headline: "1r premi",
      summary:
        "Una taula de jocs amb una matriu de LED RGB i una pantalla LCD. Vaig modelar la carcassa amb SketchUp, vaig simular el circuit amb Tinkercad i vaig programar l'Snake i el Tetris en C++.",
      detail: "La vaig fer al Batxillerat, a l'IES La Patacona, curs 2023/24.",
      did: [
        "Modelar la carcassa amb SketchUp",
        "Simular el circuit amb Tinkercad",
        "Muntar la matriu de LED, els botons i la pantalla LCD",
        "Programar l'Snake i el Tetris en C++",
      ],
      steps: [
        { title: "El model", text: "Vaig dissenyar la carcassa amb SketchUp, amb lloc per als LED, els botons i la LCD." },
        { title: "El circuit", text: "El vaig simular amb Tinkercad abans de muntar-lo: tires de LED RGB i un Arduino." },
        { title: "Els jocs", text: "L'Snake i el Tetris estan escrits en C++ i es veuen en la matriu." },
      ],
      facts: [{ k: "Jocs", v: "Snake i Tetris" }],
      media: {
        result: { label: "Acabada", alt: "Quatre fotos de la taula d'arcade acabada: enganxines, botons laterals i pantalla de joc" },
        model: { label: "Model 3D", alt: "Model 3D de la taula d'arcade fet amb SketchUp, vist des de diversos costats" },
        circuit: { label: "Circuit", alt: "Esquema del circuit, tira de LED, pantalla LCD i cablejat muntat" },
      },
    },
    f1gest: {
      title: "F1Gest",
      status: "Pràctiques de la UPV",
      kind: "Gestió d'un campionat de F1 en C#",
      stage: "F1Gest",
      short: "F1Gest",
      headline: "C# i SQL",
      summary:
        "Un panell de control de carrera: dones d'alta pilots, els fitxes en una escuderia, els poses en la carrera i apuntes els incidents perquè els comissaris els sancionen.",
      detail:
        "La lògica va en una llibreria de classes a banda, amb Entity Framework sobre SQL Server, i cada entitat té les seues proves.",
      did: [
        "Alta de pilots i fitxatges per escuderia",
        "Inscripció en carreres",
        "Registre d'incidents i sancions",
        "Lògica en una llibreria a banda, amb proves per entitat",
      ],
      steps: [
        { title: "Prepares la graella", text: "Dones d'alta pilots, els fitxes en una escuderia i els poses en la carrera." },
        { title: "Apuntes els incidents", text: "El que passa en la carrera queda registrat." },
        { title: "Els comissaris sancionen", text: "Cada incident pot acabar en una penalització." },
      ],
      facts: [],
      media: {
        admin: { label: "Administrador", alt: "Panell d'administració de F1Gest amb les accions laterals i la taula de pilots penalitzats" },
      },
    },
    presupuestos: {
      title: "Pressupostos",
      status: "En ús a Navarrete Hnos Aluminio",
      kind: "Eina per a una fusteria d'alumini",
      stage: "Pressupostos",
      short: "Pressupostos",
      headline: "En ús real",
      summary:
        "Calcula el preu de finestres, corredisses i persianes a partir de les mesures, guarda els clients i fa pressupostos i factures en PDF.",
      did: [
        "Calcular preus a partir de les mesures",
        "Finestres, corredisses i persianes",
        "Guardar els clients",
        "Fer pressupostos i factures en PDF",
      ],
      steps: [
        { title: "Tries el producte", text: "Finestra, corredissa o persiana, amb les seues mesures." },
        { title: "Ix el preu", text: "L'eina el calcula i afig la línia al pressupost." },
        { title: "L'envies al client", text: "En PDF, i d'ahí a la factura." },
      ],
      facts: [],
      media: {
        quote: { label: "Pressupost", alt: "Pantalla d'un pressupost generat amb línies de producte, mesures i imports" },
      },
    },
    noticias: {
      title: "Premsa a Telegram",
      status: "M'arriba cada dia a les 8:00",
      kind: "Automatització amb n8n i Gemini",
      stage: "Premsa",
      short: "Premsa",
      headline: "8:00",
      summary:
        "Un flux de n8n llig diversos diaris per RSS, lleva els duplicats, li demana a Gemini un resum per temes i me l'envia per Telegram.",
      did: [
        "Llegir diversos diaris per RSS",
        "Llevar les notícies duplicades",
        "Demanar a Gemini un resum per temes",
        "Enviar-me'l per Telegram cada matí",
      ],
      steps: [
        { title: "Llig els diaris", text: "Un flux de n8n arreplega les notícies de diversos RSS." },
        { title: "Neteja", text: "Lleva les que estan repetides." },
        { title: "Resumix", text: "Gemini les agrupa per temes." },
        { title: "M'ho envia", text: "A les 8:00 ho tinc en Telegram." },
      ],
      facts: [],
      media: {
        flow: { label: "Flux", alt: "Diagrama del flux de n8n amb nodes RSS, filtratge, Gemini i Telegram" },
      },
    },
  },
  contact: {
    heading: "Escriu-me",
    sub: "Per un projecte, unes pràctiques o qualsevol dubte sobre el que has vist ací. M'arriba al moment.",
    name: "El teu nom",
    reply: "On et responc",
    replyHint: "Correu, telèfon o usuari de Telegram",
    message: "Missatge",
    send: "Enviar",
    sending: "Enviant",
    sent: "Missatge enviat. Et responc quan el llija.",
    another: "Escriure'n un altre",
    missing: "Ompli els tres camps perquè puga respondre't.",
    failed: "No s'ha pogut enviar. Torna a provar o escriu-me a",
  },
  notFound: {
    title: "Aquesta pàgina no existeix",
    text: "Potser l'enllaç està mal escrit o l'he llevada.",
    back: "Tornar a l'inici",
  },
};

export default va;
