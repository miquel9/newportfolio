import type { Dict } from "./es";

const va: Dict = {
  meta: {
    title: "Miquel Navarrete · Visió per computador, IA i programari a mida",
    description:
      "Estudiant d'Enginyeria Informàtica a la UPV. Construïsc sistemes de visió per computador, automatitzacions amb IA i aplicacions per a negocis reals.",
    ogTagline: "Visió per computador · Automatització amb IA · Programari a mida",
  },
  skip: "Saltar al contingut",
  nav: {
    projects: "Projectes",
    pipeline: "Què faig",
    about: "Sobre mi",
    contact: "Contacte",
    command: "Cercar…",
    toLight: "Canviar a tema clar",
    toDark: "Canviar a tema fosc",
    language: "Idioma",
  },
  hero: {
    role: "Enginyeria Informàtica · UPV",
    status: "Obert a pràctiques i projectes",
    lines: ["Faig que les", "màquines vegen", "i es moguen."],
    sub: "Visió per computador, automatització amb IA i aplicacions a mida. Programari que ix de la pantalla i toca el món real.",
    primary: "Escriu-me",
    secondary: "Veure projectes",
    hint: "per a navegar",
  },
  feed: {
    label: "cam_01 · kinema nexus",
    live: "EN DIRECTE",
    tracking: "postura detectada",
    alt: "Un operador amb els braços alçats; la càmera marca muscles, colzes i canells i mostra els angles 73,1 i 80,9 graus",
    joints: "articulacions",
    elbowL: "colze esq.",
    elbowR: "colze dret",
    target: "destí",
  },
  work: {
    eyebrow: "Projectes",
    heading: "El que he construït",
    sub: "Set projectes, de la visió per computador al maquinari. Obri qualsevol per a veure'n el detall.",
    open: "Veure detall",
    close: "Tancar",
    stack: "Stack",
    screens: "Pantalles",
    appTheme: "Tema de l'app",
    light: "Clar",
    dark: "Fosc",
    award: "1r premi",
    scan: "Passa el cursor per a mesurar",
    prev: "Anterior",
    next: "Següent",
  },
  projects: {
    kinema: {
      title: "Kinema Nexus",
      status: "DAIDALONIC · en desenvolupament, en equip",
      kind: "Teleoperació d'un braç UR5 amb visió per computador",
      summary:
        "Una càmera segueix el braç de l'operador i el robot repeteix el moviment. Detecte les articulacions amb YOLO Pose i calcule angles d'espatlla i colze.",
      detail:
        "El sistema valida cada posició abans d'enviar-la: limita el recorregut perquè l'efector mai travesse la taula de treball. El vam validar primer en simulació amb RoboDK, al llarg de 21 fases documentades.",
      metrics: [
        { k: "robot", v: "UR5" },
        { k: "model", v: "YOLO Pose" },
        { k: "fases", v: "21" },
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
        "Poses una targeta de grandària normalitzada al costat de l'objecte i l'app calcula les seues mesures reals, amb el marge d'error inclòs.",
      detail:
        "A la foto d'exemple detecta la targeta com a referència i mesura la peça roja: 44,1 per 28,6 mm. Encara estic afinant la precisió amb fotos reals i preparant el reconeixement amb ML.",
      metrics: [
        { k: "ref", v: "ID-1 · 85,60×53,98" },
        { k: "peça", v: "44,1×28,6 mm" },
        { k: "error", v: "±1,0 mm" },
      ],
      media: {
        raw: { label: "Entrada", alt: "Una targeta bancària i una peça roja sobre una taula de fusta, abans de mesurar" },
        annotated: { label: "Mesura", alt: "La mateixa foto amb la targeta marcada com a referència i la peça mesurada: 44,1 per 28,6 mm" },
      },
    },
    running: {
      title: "Running la Safor",
      status: "Projecte de la UPV · Java",
      kind: "App d'escriptori per a corredors",
      summary:
        "Importa rutes GPX, les dibuixa sobre un mapa i calcula ritme, desnivell i calories. Resum mensual amb objectius, anotacions sobre el mapa i tema clar o fosc.",
      metrics: [
        { k: "entrada", v: "GPX" },
        { k: "temes", v: "clar / fosc" },
      ],
      media: {
        summary: { label: "Resum", alt: "Resum mensual amb distància, temps, desnivell, calories i objectiu" },
        route: { label: "Ruta", alt: "Ruta GPX dibuixada sobre el mapa amb velocitat, desnivell i perfil d'altitud" },
        maps: { label: "Mapes", alt: "Gestió de mapes descarregats per a usar sense connexió" },
        login: { label: "Accés", alt: "Pantalla d'inici de sessió de l'aplicació" },
      },
    },
    arcade: {
      title: "Taula d'arcade",
      status: "1r premi · Fira Tecnològica UPV 2024",
      kind: "Maquinari amb Arduino i C++",
      summary:
        "Una taula de jocs amb matriu de LED RGB i pantalla LCD. Vaig modelar la carcassa amb SketchUp, vaig simular el circuit amb Tinkercad i la vaig programar en C++ sobre Arduino: Snake i Tetris.",
      detail: "Projecte de Batxillerat a l'IES La Patacona, curs 2023/24.",
      metrics: [
        { k: "jocs", v: "Snake · Tetris" },
        { k: "curs", v: "2023/24" },
      ],
      media: {
        result: { label: "Resultat", alt: "Quatre fotos de la taula d'arcade acabada: enganxines, botons laterals i pantalla de joc" },
        model: { label: "Modelatge 3D", alt: "Model 3D de la taula d'arcade fet amb SketchUp, vist des de diversos costats" },
        circuit: { label: "Circuit", alt: "Esquema del circuit, tira de LED, pantalla LCD i cablejat muntat" },
      },
    },
    f1gest: {
      title: "F1Gest",
      status: "Projecte de pràctiques · UPV",
      kind: "Gestió d'un campionat de F1 en C#",
      summary:
        "Un panell de control de carrera: dona d'alta pilots, els contracta en una escuderia, els afig a la carrera i anota incidents. Els comissaris els investiguen i sancionen.",
      detail:
        "La lògica està separada de la interfície en una llibreria de classes amb Entity Framework sobre SQL Server, i la cobreixen proves de disseny d'objectes per a cada entitat.",
      metrics: [{ k: "capes", v: "UI · lògica · dades" }],
      media: {
        admin: { label: "Administrador", alt: "Panell d'administració de F1Gest amb les accions laterals i la taula de pilots penalitzats" },
      },
    },
    presupuestos: {
      title: "Pressupostos",
      status: "En ús · Navarrete Hnos Aluminio",
      kind: "Eina per a una fusteria d'alumini",
      summary:
        "Calcula el preu de finestres, corredisses i persianes segons les mesures, guarda clients i fa pressupostos i factures en PDF.",
      metrics: [{ k: "eixida", v: "PDF" }],
      media: {
        quote: { label: "Pressupost", alt: "Pantalla d'un pressupost generat amb línies de producte, mesures i imports" },
      },
    },
    noticias: {
      title: "Premsa a Telegram",
      status: "Cron · cada dia a les 08:00",
      kind: "Automatització amb IA",
      summary:
        "Un flux de n8n llig diversos diaris per RSS, elimina duplicats, demana a Gemini un resum per temes i l'envia al meu Telegram.",
      metrics: [{ k: "cron", v: "0 8 * * *" }],
      media: {
        flow: { label: "Flux", alt: "Diagrama del flux de n8n amb nodes RSS, filtratge, Gemini i Telegram" },
      },
    },
  },
  pipeline: {
    eyebrow: "Què faig",
    heading: "De la càmera a l'acció",
    sub: "Pense cada projecte com un sistema: alguna cosa que percep, alguna cosa que decideix i alguna cosa que lliura un resultat útil.",
    used: "L'he usat en",
    stages: [
      {
        tag: "percebre",
        title: "Visió per computador",
        text: "Detectar persones, objectes i mesures en imatges o vídeo, i convertir el que veu la càmera en dades que un programa o un robot puga usar.",
        proof: "Kinema Nexus, Medidor",
      },
      {
        tag: "processar",
        title: "Automatització amb IA",
        text: "Fluxos que treballen sols: arrepleguen informació, la netegen, la resumeixen amb un model de llenguatge i la lliuren on la necessites.",
        proof: "Premsa a Telegram",
      },
      {
        tag: "lliurar",
        title: "Aplicacions a mida",
        text: "Eines web i d'escriptori que resolen una feina concreta d'un negoci, des de la idea fins que s'usen cada dia.",
        proof: "Pressupostos, Running la Safor, F1Gest",
      },
    ],
  },
  stack: {
    eyebrow: "Stack",
    heading: "Eines amb què treballe",
  },
  about: {
    eyebrow: "Sobre mi",
    statement:
      "M'interessa el que passa quan el programari ix de la pantalla: una càmera que entén el que veu, un robot que repeteix un gest, un flux que treballa sol. I també les eines xicotetes que un negoci usa cada dia.",
    log: [
      { ref: "HEAD", title: "DAIDALONIC · Kinema Nexus", text: "Part de l'equip de robòtica i visió que teleopera un braç industrial UR5." },
      { ref: "en curs", title: "Enginyeria Informàtica, UPV", text: "Grau a la Universitat Politècnica de València." },
      { ref: "2024", title: "1r premi · Fira Tecnològica UPV", text: "Una taula d'arcade amb Arduino i C++: Snake, Tetris i matriu de LED RGB, amb la carcassa modelada en 3D." },
    ],
  },
  contact: {
    eyebrow: "Contacte",
    heading: "Tens alguna cosa al cap?",
    sub: "Conta'm què necessites i et responc.",
    copy: "Copiar correu",
    copied: "Copiat",
    legend: "De què vols parlar",
    topics: ["Projecte de programari", "Automatització amb IA", "Visió o robòtica", "Pràctiques o treball"],
    nameLabel: "El teu nom",
    namePh: "Com et diuen",
    msgLabel: "Missatge",
    msgPh: "Què necessites i per a quan",
    help: "S'obrirà la teua aplicació de correu amb el missatge a punt.",
    error: "Conta'm una mica més, amb unes poques frases n'hi ha prou.",
    send: "Enviar missatge",
  },
  cmd: {
    title: "Paleta d'ordres",
    placeholder: "Escriu una ordre o cerca…",
    empty: "Sense resultats",
    groups: { nav: "Navegar", projects: "Projectes", actions: "Accions", links: "Enllaços" },
    home: "Inici",
    copyEmail: "Copiar correu",
    copied: "Correu copiat",
    toggleTheme: "Canviar tema",
    switchLang: "Canviar idioma:",
    write: "Escriure un correu",
    hints: { move: "moure's", open: "obrir", close: "tancar" },
  },
  telemetry: { section: "secció", scroll: "scroll", local: "VLC" },
  footer: {
    rights: "Tots els drets reservats",
    built: "Next.js · desplegat a Vercel",
    top: "Tornar amunt",
  },
  notFound: { title: "Aquesta ruta no existeix", text: "El senyal s'ha perdut pel camí.", back: "Tornar a l'inici" },
};

export default va;
