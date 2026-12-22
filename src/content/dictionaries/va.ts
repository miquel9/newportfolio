import type { Dict } from "./es";

const va: Dict = {
  meta: {
    title: "Miquel Navarrete, estudiant d'Enginyeria Informàtica",
    description:
      "Estudie Enginyeria Informàtica a la UPV. Ací hi ha els meus projectes de visió per computador, automatització amb IA i aplicacions per a negocis.",
  },
  skip: "Saltar al contingut",
  nav: {
    main: "Principal",
    projects: "Projectes",
    skills: "El que faig",
    about: "Sobre mi",
    contact: "Contacte",
    menu: "Menú",
    toLight: "Canviar a tema clar",
    toDark: "Canviar a tema fosc",
    language: "Idioma",
  },
  hero: {
    intro: "Soc Miquel, estudiant d'Enginyeria Informàtica a la UPV.",
    lines: ["Robòtica, visió", "artificial i", "apps web."],
    sub: "A la carrera veig programació, xarxes, sistemes operatius i bases de dades; fora de classe em centre en visió per computador i robòtica. Ara estic a DAIDALONIC desenvolupant la part de visió de Kinema Nexus: el sistema que segueix els moviments d'una persona amb una càmera i els convertix en angles per a un braç robòtic UR5.",
    primary: "Veure projectes",
    secondary: "Escriu-me",
  },
  morph: {
    label: "El meu nom i els meus projectes dibuixats amb partícules",
    student: "Estudiant d'Enginyeria Informàtica",
    software: "Aplicacions a mida",
  },
  work: {
    heading: "Projectes",
    moreHeading: "Altres projectes",
    moreSub: "Més xicotets: un de classe i dos que es fan servir cada dia.",
    more: "Com funciona",
    armHint: "Un dibuix amb dos articulacions: mou el cursor o toca i et segueix. Com el robot de veritat, mai travessa la taula.",
    armAlt: "Dibuix d'un braç robòtic sobre una taula, amb els angles d'espatla i colze",
    close: "Tancar",
    stack: "Fet amb",
    screens: "Pantalles",
    appTheme: "Tema de l'app",
    light: "Clar",
    dark: "Fosc",
    scan: "Passa el cursor per a mesurar",
    prev: "Projecte anterior",
    next: "Següent",
  },
  projects: {
    kinema: {
      title: "Kinema Nexus",
      status: "DAIDALONIC, en desenvolupament i en equip",
      kind: "Teleoperació d'un braç UR5 amb visió per computador",
      summary:
        "Una càmera segueix el braç de l'operador i el robot repeteix el moviment. Detecte les articulacions amb YOLO Pose i calcule els angles d'espatla i colze.",
      detail:
        "Abans d'enviar una posició al robot, el sistema la comprova i limita el recorregut perquè l'efector mai travesse la taula. El vam provar primer en simulació amb RoboDK, en 21 fases documentades.",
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
      summary:
        "Poses una targeta normal al costat de l'objecte i l'app en trau les mesures reals, amb el marge d'error.",
      detail:
        "A la foto d'exemple fa servir la targeta com a referència i mesura la peça roja: 44,1 per 28,6 mm. Encara estic afinant la precisió amb fotos reals i preparant el reconeixement amb ML.",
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
      summary:
        "Importa rutes GPX, les pinta sobre un mapa i calcula ritme, desnivell i calories. Té un resum mensual amb objectius, notes sobre el mapa i tema clar o fosc.",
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
      summary:
        "Una taula de jocs amb una matriu de LED RGB i una pantalla LCD. Vaig modelar la carcassa amb SketchUp, vaig simular el circuit amb Tinkercad i vaig programar l'Snake i el Tetris en C++.",
      detail: "La vaig fer al Batxillerat, a l'IES La Patacona, curs 2023/24.",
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
      summary:
        "Un panell de control de carrera: dones d'alta pilots, els fitxes en una escuderia, els poses en la carrera i apuntes els incidents perquè els comissaris els sancionen.",
      detail:
        "La lògica va en una llibreria de classes a banda, amb Entity Framework sobre SQL Server, i cada entitat té les seues proves.",
      facts: [],
      media: {
        admin: { label: "Administrador", alt: "Panell d'administració de F1Gest amb les accions laterals i la taula de pilots penalitzats" },
      },
    },
    presupuestos: {
      title: "Pressupostos",
      status: "En ús a Navarrete Hnos Aluminio",
      kind: "Eina per a una fusteria d'alumini",
      summary:
        "Calcula el preu de finestres, corredisses i persianes a partir de les mesures, guarda els clients i fa pressupostos i factures en PDF.",
      facts: [],
      media: {
        quote: { label: "Pressupost", alt: "Pantalla d'un pressupost generat amb línies de producte, mesures i imports" },
      },
    },
    noticias: {
      title: "Premsa a Telegram",
      status: "M'arriba cada dia a les 8:00",
      kind: "Automatització amb n8n i Gemini",
      summary:
        "Un flux de n8n llig diversos diaris per RSS, lleva els duplicats, li demana a Gemini un resum per temes i me l'envia per Telegram.",
      facts: [],
      media: {
        flow: { label: "Flux", alt: "Diagrama del flux de n8n amb nodes RSS, filtratge, Gemini i Telegram" },
      },
    },
  },
  skills: {
    heading: "El que faig",
    used: "L'he usat en",
    items: [
      {
        title: "Visió per computador",
        text: "Detectar persones, objectes i mesures en fotos o vídeo, i convertir el que veu la càmera en dades que un programa o un robot puga fer servir.",
        projects: ["kinema", "medidor"],
      },
      {
        title: "Automatització amb IA",
        text: "Fluxos que treballen sols: arrepleguen informació, la netegen, la resumeixen amb un model de llenguatge i te la deixen on la necessites.",
        projects: ["noticias"],
      },
      {
        title: "Aplicacions a mida",
        text: "Eines web i d'escriptori per a una faena concreta d'un negoci, des de la primera idea fins que es fan servir cada dia.",
        projects: ["presupuestos", "running", "f1gest"],
      },
    ],
  },
  about: {
    heading: "Sobre mi",
    statement:
      "M'agrada vore funcionar fora de la pantalla el que programe. Un robot que copia el meu braç, per exemple, o un programa amb què una fusteria fa els seus pressupostos.",
    timeline: [
      { when: "Ara", title: "DAIDALONIC, Kinema Nexus", text: "Estic a l'equip de robòtica i visió que teleopera un braç industrial UR5." },
      { when: "En curs", title: "Grau en Enginyeria Informàtica", text: "Universitat Politècnica de València." },
      { when: "2024", title: "Primer premi, Fira Tecnològica UPV", text: "Amb la taula d'arcade d'Arduino que vaig fer al Batxillerat." },
    ],
    stackHeading: "Amb què treballe",
    stackGroups: {
      languages: "Llenguatges",
      vision: "Visió i IA",
      web: "Web i mòbil",
      tools: "Eines",
    },
  },
  contact: {
    heading: "Escriu-me i en parlem",
    sub: "Per un projecte, unes pràctiques o qualsevol dubte sobre el que hi ha en esta pàgina.",
    copy: "Copiar correu",
    copied: "Copiat",
    legend: "De què vols parlar",
    topics: ["Projecte de programari", "Automatització amb IA", "Visió o robòtica", "Pràctiques o treball"],
    nameLabel: "El teu nom",
    namePh: "Laura Garcia",
    msgLabel: "Missatge",
    help: "S'obrirà la teua aplicació de correu amb el missatge escrit.",
    error: "El missatge és massa curt. Escriu almenys un parell de frases.",
    send: "Obrir al meu correu",
  },
  cmd: {
    title: "Cercar al web",
    placeholder: "Cerca una secció, un projecte o una acció",
    empty: "No hi ha res amb eixe nom",
    groups: { nav: "Seccions", projects: "Projectes", actions: "Accions", links: "Enllaços" },
    home: "Inici",
    copyEmail: "Copiar correu",
    copied: "Correu copiat",
    toggleTheme: "Canviar tema",
    switchLang: "Veure en",
    write: "Escriure un correu",
    hints: { move: "moure's", open: "obrir", close: "tancar" },
  },
  footer: { top: "Tornar amunt" },
  notFound: {
    title: "Aquesta pàgina no existeix",
    text: "Potser l'enllaç està mal escrit o l'he llevada.",
    back: "Tornar a l'inici",
  },
};

export default va;
