import type { Dict } from "./es";

const en: Dict = {
  meta: {
    title: "Miquel Navarrete · Computer vision, AI and custom software",
    description:
      "Computer Engineering student at UPV. I build computer vision systems, AI automations and applications for real businesses.",
    ogTagline: "Computer vision · AI automation · Custom software",
  },
  skip: "Skip to content",
  nav: {
    projects: "Projects",
    pipeline: "What I do",
    about: "About",
    contact: "Contact",
    command: "Search…",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    language: "Language",
  },
  hero: {
    role: "Computer Engineering · UPV",
    status: "Open to internships and projects",
    lines: ["I make", "machines see", "and move."],
    sub: "Computer vision, AI automation and custom software. Software that leaves the screen and touches the real world.",
    primary: "Contact me",
    secondary: "See projects",
    hint: "to navigate",
  },
  feed: {
    label: "cam_01 · kinema nexus",
    live: "LIVE",
    tracking: "pose detected",
    alt: "An operator with raised arms; the camera marks shoulders, elbows and wrists and shows the angles 73.1 and 80.9 degrees",
    joints: "joints",
    elbowL: "left elbow",
    elbowR: "right elbow",
    target: "target",
  },
  work: {
    eyebrow: "Projects",
    heading: "What I have built",
    sub: "Seven projects, from computer vision to hardware. Open any of them to see the details.",
    open: "View details",
    close: "Close",
    stack: "Stack",
    screens: "Screens",
    appTheme: "App theme",
    light: "Light",
    dark: "Dark",
    award: "1st prize",
    scan: "Hover to measure",
    prev: "Previous",
    next: "Next",
  },
  projects: {
    kinema: {
      title: "Kinema Nexus",
      status: "DAIDALONIC · in development, team project",
      kind: "Teleoperation of a UR5 arm with computer vision",
      summary:
        "A camera follows the operator's arm and the robot repeats the movement. I detect the joints with YOLO Pose and calculate shoulder and elbow angles.",
      detail:
        "The system checks every position before sending it: it limits the range so the end effector never crosses the work table. We first validated it in simulation with RoboDK, across 21 documented phases.",
      metrics: [
        { k: "robot", v: "UR5" },
        { k: "model", v: "YOLO Pose" },
        { k: "phases", v: "21" },
      ],
      media: {
        live: { label: "Live", alt: "An operator with raised arms; the camera marks shoulders, elbows and wrists with their angles" },
        calib: { label: "Calibration", alt: "Calibration screen with instructions on how to stand in front of the camera" },
      },
    },
    medidor: {
      title: "Medidor",
      status: "Prototype in development",
      kind: "Android app that measures objects with the camera",
      summary:
        "You place a standard-size card next to the object and the app calculates its real dimensions, with the margin of error included.",
      detail:
        "In the sample photo it detects the card as the reference and measures the red piece: 44.1 by 28.6 mm. I am still tuning the precision with real photos and preparing ML-based recognition.",
      metrics: [
        { k: "ref", v: "ID-1 · 85.60×53.98" },
        { k: "piece", v: "44.1×28.6 mm" },
        { k: "error", v: "±1.0 mm" },
      ],
      media: {
        raw: { label: "Input", alt: "A bank card and a red piece on a wooden table, before measuring" },
        annotated: { label: "Measured", alt: "The same photo with the card marked as reference and the piece measured: 44.1 by 28.6 mm" },
      },
    },
    running: {
      title: "Running la Safor",
      status: "UPV project · Java",
      kind: "Desktop app for runners",
      summary:
        "It imports GPX routes, draws them on a map and calculates pace, elevation and calories. Monthly summary with goals, map annotations and a light or dark theme.",
      metrics: [
        { k: "input", v: "GPX" },
        { k: "themes", v: "light / dark" },
      ],
      media: {
        summary: { label: "Summary", alt: "Monthly summary with distance, time, elevation, calories and goal" },
        route: { label: "Route", alt: "GPX route drawn on the map with speed, elevation and altitude profile" },
        maps: { label: "Maps", alt: "Management of downloaded maps for offline use" },
        login: { label: "Sign in", alt: "The application's sign-in screen" },
      },
    },
    arcade: {
      title: "Arcade table",
      status: "1st prize · UPV Technology Fair 2024",
      kind: "Hardware with Arduino and C++",
      summary:
        "A game table with an RGB LED matrix and an LCD screen. I modelled the case in SketchUp, simulated the circuit in Tinkercad and programmed it in C++ on Arduino: Snake and Tetris.",
      detail: "Baccalaureate project at IES La Patacona, school year 2023/24.",
      metrics: [
        { k: "games", v: "Snake · Tetris" },
        { k: "year", v: "2023/24" },
      ],
      media: {
        result: { label: "Result", alt: "Four photos of the finished arcade table: stickers, side buttons and game screen" },
        model: { label: "3D model", alt: "3D model of the arcade table made in SketchUp, seen from several sides" },
        circuit: { label: "Circuit", alt: "Circuit diagram, LED strip, LCD screen and assembled wiring" },
      },
    },
    f1gest: {
      title: "F1Gest",
      status: "Internship project · UPV",
      kind: "F1 championship management in C#",
      summary:
        "A race control panel: it registers drivers, signs them to a team, adds them to a race and logs incidents. Stewards investigate them and apply penalties.",
      detail:
        "The logic is separated from the interface in a class library using Entity Framework on SQL Server, and object-design tests cover every entity.",
      metrics: [{ k: "layers", v: "UI · logic · data" }],
      media: {
        admin: { label: "Administrator", alt: "F1Gest administration panel with the side actions and the table of penalised drivers" },
      },
    },
    presupuestos: {
      title: "Quotes",
      status: "In use · Navarrete Hnos Aluminio",
      kind: "A tool for an aluminium joinery shop",
      summary:
        "It calculates the price of windows, sliding doors and shutters from their measurements, stores customers and produces quotes and invoices as PDF.",
      metrics: [{ k: "output", v: "PDF" }],
      media: {
        quote: { label: "Quote", alt: "Screen of a generated quote with product lines, measurements and amounts" },
      },
    },
    noticias: {
      title: "News on Telegram",
      status: "Cron · every day at 08:00",
      kind: "AI automation",
      summary:
        "An n8n flow reads several newspapers through RSS, removes duplicates, asks Gemini for a summary by topic and sends it to my Telegram.",
      metrics: [{ k: "cron", v: "0 8 * * *" }],
      media: {
        flow: { label: "Flow", alt: "Diagram of the n8n flow with RSS, filtering, Gemini and Telegram nodes" },
      },
    },
  },
  pipeline: {
    eyebrow: "What I do",
    heading: "From camera to action",
    sub: "I think of every project as a system: something that perceives, something that decides and something that delivers a useful result.",
    used: "Used in",
    stages: [
      {
        tag: "perceive",
        title: "Computer vision",
        text: "Detecting people, objects and measurements in images or video, and turning what the camera sees into data that a program or a robot can use.",
        proof: "Kinema Nexus, Medidor",
      },
      {
        tag: "process",
        title: "AI automation",
        text: "Flows that work on their own: they collect information, clean it, summarise it with a language model and deliver it wherever you need it.",
        proof: "News on Telegram",
      },
      {
        tag: "deliver",
        title: "Custom software",
        text: "Web and desktop tools that solve one concrete job for a business, from the idea to the day it is used every day.",
        proof: "Quotes, Running la Safor, F1Gest",
      },
    ],
  },
  stack: {
    eyebrow: "Stack",
    heading: "Tools I work with",
  },
  about: {
    eyebrow: "About",
    statement:
      "I am interested in what happens when software leaves the screen: a camera that understands what it sees, a robot that repeats a gesture, a flow that works on its own. And also the small tools a business uses every day.",
    log: [
      { ref: "HEAD", title: "DAIDALONIC · Kinema Nexus", text: "Part of the robotics and vision team that teleoperates an industrial UR5 arm." },
      { ref: "ongoing", title: "Computer Engineering, UPV", text: "Degree at the Universitat Politècnica de València." },
      { ref: "2024", title: "1st prize · UPV Technology Fair", text: "An arcade table with Arduino and C++: Snake, Tetris and an RGB LED matrix, with the case modelled in 3D." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    heading: "Got something in mind?",
    sub: "Tell me what you need and I will get back to you.",
    copy: "Copy email",
    copied: "Copied",
    legend: "What would you like to talk about",
    topics: ["Software project", "AI automation", "Vision or robotics", "Internship or job"],
    nameLabel: "Your name",
    namePh: "What should I call you",
    msgLabel: "Message",
    msgPh: "What you need and by when",
    help: "Your email app will open with the message ready.",
    error: "Tell me a bit more, a few sentences are enough.",
    send: "Send message",
  },
  cmd: {
    title: "Command palette",
    placeholder: "Type a command or search…",
    empty: "No results",
    groups: { nav: "Navigate", projects: "Projects", actions: "Actions", links: "Links" },
    home: "Home",
    copyEmail: "Copy email",
    copied: "Email copied",
    toggleTheme: "Toggle theme",
    switchLang: "Switch language:",
    write: "Write an email",
    hints: { move: "move", open: "open", close: "close" },
  },
  telemetry: { section: "section", scroll: "scroll", local: "VLC" },
  footer: {
    rights: "All rights reserved",
    built: "Next.js · deployed on Vercel",
    top: "Back to top",
  },
  notFound: { title: "This route does not exist", text: "The signal got lost on the way.", back: "Back to the home page" },
};

export default en;
