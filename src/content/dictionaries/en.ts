import type { Dict } from "./es";

const en: Dict = {
  meta: {
    title: "Miquel Navarrete, Computer Engineering student",
    description:
      "I study Computer Engineering at UPV in Valencia. These are my computer vision, AI automation and business software projects.",
  },
  skip: "Skip to content",
  nav: {
    projects: "Projects",
    skills: "What I do",
    about: "About",
    contact: "Contact",
    menu: "Menu",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    language: "Language",
  },
  hero: {
    intro: "I'm Miquel, a Computer Engineering student at UPV in Valencia.",
    lines: ["Robotics,", "computer vision", "and web apps."],
    sub: "At university I cover programming, networks, operating systems and databases; outside class I focus on computer vision and robotics. Right now I'm at DAIDALONIC building the vision side of Kinema Nexus: a system that follows a person's movements with a camera and turns them into joint angles for a UR5 robotic arm.",
    primary: "Email me",
    secondary: "See projects",
  },
  feed: {
    alt: "An operator with raised arms; the camera marks shoulders, elbows and wrists and shows the angles 73.1 and 80.9 degrees",
    caption: "A Kinema Nexus test. YOLO Pose marks shoulders, elbows and wrists, and I use those points to work out the angle the robot receives.",
    elbowL: "Left elbow",
    elbowR: "Right elbow",
  },
  work: {
    heading: "Projects",
    moreHeading: "Other projects",
    moreSub: "Smaller ones: a university assignment and two that get used every day.",
    open: "View details",
    close: "Close",
    stack: "Built with",
    screens: "Screens",
    appTheme: "App theme",
    light: "Light",
    dark: "Dark",
    scan: "Hover to measure",
    prev: "Previous project",
    next: "Next",
  },
  projects: {
    kinema: {
      title: "Kinema Nexus",
      status: "DAIDALONIC, in development as a team",
      kind: "Teleoperating a UR5 arm with computer vision",
      summary:
        "A camera follows the operator's arm and the robot repeats the movement. I detect the joints with YOLO Pose and work out the shoulder and elbow angles.",
      detail:
        "Before a position goes to the robot, the system checks it and limits the range so the end effector never goes through the table. We tested it in RoboDK first, across 21 documented phases.",
      facts: [
        { k: "Robot", v: "UR5" },
        { k: "Detection", v: "YOLO Pose" },
        { k: "Simulation phases", v: "21" },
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
        "You put a regular card next to the object and the app works out its real size, margin of error included.",
      detail:
        "In the sample photo it uses the card as a reference and measures the red piece: 44.1 by 28.6 mm. I'm still tuning the accuracy with real photos and getting ML-based recognition ready.",
      facts: [
        { k: "Reference", v: "ID-1 card, 85.60 × 53.98 mm" },
        { k: "Measured piece", v: "44.1 × 28.6 mm" },
        { k: "Margin", v: "± 1.0 mm" },
      ],
      media: {
        raw: { label: "Original photo", alt: "A bank card and a red piece on a wooden table, before measuring" },
        annotated: { label: "Measured", alt: "The same photo with the card marked as reference and the piece measured: 44.1 by 28.6 mm" },
      },
    },
    running: {
      title: "Running la Safor",
      status: "UPV project",
      kind: "Java desktop app for runners",
      summary:
        "It imports GPX routes, draws them on a map and works out pace, elevation and calories. There's a monthly summary with goals, notes on the map and a light or dark theme.",
      facts: [{ k: "Route format", v: "GPX" }],
      media: {
        summary: { label: "Summary", alt: "Monthly summary with distance, time, elevation, calories and goal" },
        route: { label: "Route", alt: "GPX route drawn on the map with speed, elevation and altitude profile" },
        maps: { label: "Maps", alt: "Management of downloaded maps for offline use" },
        login: { label: "Sign in", alt: "The application's sign-in screen" },
      },
    },
    arcade: {
      title: "Arcade table",
      status: "First prize at the UPV Technology Fair 2024",
      kind: "Hardware with Arduino and C++",
      summary:
        "A game table with an RGB LED matrix and an LCD screen. I modelled the case in SketchUp, simulated the circuit in Tinkercad and wrote Snake and Tetris in C++.",
      detail: "I made it in my last year of school, at IES La Patacona, 2023/24.",
      facts: [{ k: "Games", v: "Snake and Tetris" }],
      media: {
        result: { label: "Finished", alt: "Four photos of the finished arcade table: stickers, side buttons and game screen" },
        model: { label: "3D model", alt: "3D model of the arcade table made in SketchUp, seen from several sides" },
        circuit: { label: "Circuit", alt: "Circuit diagram, LED strip, LCD screen and assembled wiring" },
      },
    },
    f1gest: {
      title: "F1Gest",
      status: "UPV coursework",
      kind: "F1 championship management in C#",
      summary:
        "A race control panel: you register drivers, sign them to a team, enter them in a race and log incidents so the stewards can hand out penalties.",
      detail:
        "The logic lives in a separate class library, with Entity Framework on SQL Server, and every entity has its own tests.",
      facts: [],
      media: {
        admin: { label: "Administrator", alt: "F1Gest administration panel with the side actions and the table of penalised drivers" },
      },
    },
    presupuestos: {
      title: "Quotes",
      status: "In use at Navarrete Hnos Aluminio",
      kind: "A tool for an aluminium joinery shop",
      summary:
        "It prices windows, sliding doors and shutters from their measurements, keeps the customer list and produces quotes and invoices as PDF.",
      facts: [],
      media: {
        quote: { label: "Quote", alt: "Screen of a generated quote with product lines, measurements and amounts" },
      },
    },
    noticias: {
      title: "News on Telegram",
      status: "Arrives every day at 8:00",
      kind: "Automation with n8n and Gemini",
      summary:
        "An n8n flow reads several newspapers over RSS, drops the duplicates, asks Gemini for a summary by topic and sends it to my Telegram.",
      facts: [],
      media: {
        flow: { label: "Flow", alt: "Diagram of the n8n flow with RSS, filtering, Gemini and Telegram nodes" },
      },
    },
  },
  skills: {
    heading: "What I do",
    used: "Used in",
    items: [
      {
        title: "Computer vision",
        text: "Finding people, objects and measurements in photos or video, and turning what the camera sees into data a program or a robot can use.",
        projects: ["kinema", "medidor"],
      },
      {
        title: "AI automation",
        text: "Flows that run on their own: they collect information, clean it up, summarise it with a language model and drop it wherever you need it.",
        projects: ["noticias"],
      },
      {
        title: "Custom software",
        text: "Web and desktop tools for one specific job in a business, from the first idea to the day it's used every day.",
        projects: ["presupuestos", "running", "f1gest"],
      },
    ],
  },
  about: {
    heading: "About",
    statement:
      "I'm interested in what happens when software leaves the screen: a camera that understands what it sees, a robot that repeats a gesture, a flow that runs on its own. And also the small tools a business uses every day.",
    timeline: [
      { when: "Now", title: "DAIDALONIC, Kinema Nexus", text: "I'm on the robotics and vision team that teleoperates an industrial UR5 arm." },
      { when: "Ongoing", title: "BSc in Computer Engineering", text: "Universitat Politècnica de València." },
      { when: "2024", title: "First prize, UPV Technology Fair", text: "With the Arduino arcade table I built at school." },
    ],
    stackHeading: "What I work with",
    stackGroups: {
      languages: "Languages",
      vision: "Vision and AI",
      web: "Web and mobile",
      tools: "Tools",
    },
  },
  contact: {
    heading: "Got something in mind?",
    sub: "If you have a project, an internship offer or a question about anything here, email me.",
    copy: "Copy email",
    copied: "Copied",
    legend: "What would you like to talk about",
    topics: ["Software project", "AI automation", "Vision or robotics", "Internship or job"],
    nameLabel: "Your name",
    namePh: "Laura Smith",
    msgLabel: "Message",
    help: "Your email app will open with the message already written.",
    error: "The message is too short. Write at least a couple of sentences.",
    send: "Open in my email app",
  },
  cmd: {
    title: "Search the site",
    placeholder: "Search for a section, a project or an action",
    empty: "Nothing with that name",
    groups: { nav: "Sections", projects: "Projects", actions: "Actions", links: "Links" },
    home: "Home",
    copyEmail: "Copy email",
    copied: "Email copied",
    toggleTheme: "Toggle theme",
    switchLang: "View in",
    write: "Write an email",
    hints: { move: "move", open: "open", close: "close" },
  },
  footer: { top: "Back to top" },
  notFound: {
    title: "This page doesn't exist",
    text: "The link may be mistyped, or I may have removed the page.",
    back: "Back to the home page",
  },
};

export default en;
