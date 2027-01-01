import type { Dict } from "./es";

const en: Dict = {
  meta: {
    title: "Miquel Navarrete, Computer Engineering student",
    description:
      "I study Computer Engineering at UPV in Valencia. These are my computer vision, robotics, AI automation and custom software projects.",
  },
  skip: "Skip to content",
  ui: {
    contacts: "Links",
    language: "Language",
    stops: "Projects",
    intro: "Intro",
    contact: "Contact",
    did: "What I did",
    builtWith: "Built with",
    open: "See the project",
    next: "Next:",
    writeMe: "get in touch",
    back: "Back to start",
    scroll: "Scroll down to see the projects",
    swipe: "Swipe up",
    project: "Project",
    close: "Close",
    how: "How it works",
    screens: "Pictures",
    compare: "Move the bar to see the measurement",
    appTheme: "App theme",
    light: "Light",
    dark: "Dark",
  },
  intro: {
    lead: "Computer Engineering student at UPV in Valencia.",
    note: "I work on computer vision, robotics and custom software. I like seeing what I program do something off the screen.",
    start: "See projects",
    hint: "or scroll down",
    pathHeading: "So far",
    path: [
      { when: "Now", title: "DAIDALONIC", text: "Robotics and vision team, on Kinema Nexus" },
      { when: "Ongoing", title: "BSc in Computer Engineering", text: "Universitat Politècnica de València" },
      { when: "2024", title: "First prize, UPV Technology Fair", text: "With the arcade table I built at school" },
    ],
  },
  projects: {
    kinema: {
      title: "Kinema Nexus",
      status: "DAIDALONIC, in development as a team",
      kind: "Teleoperating a UR5 arm with computer vision",
      stage: "Kinema Nexus",
      short: "Kinema Nexus",
      headline: "UR5 arm",
      summary:
        "A camera follows the operator's arm and the robot repeats the movement. I detect the joints with YOLO Pose and work out the shoulder and elbow angles.",
      detail:
        "Before a position goes to the robot, the system checks it and limits the range so the end effector never goes through the table. We tested it in RoboDK first, across 21 documented phases.",
      did: [
        "Detect the operator's joints with YOLO Pose",
        "Work out the shoulder and elbow angles",
        "Check every position before it goes to the robot",
        "Test it in RoboDK simulation first",
      ],
      steps: [
        { title: "The camera sees the operator", text: "YOLO Pose finds shoulders, elbows and wrists in the image." },
        { title: "Joints become angles", text: "From those points I work out how far the shoulder and elbow turn." },
        { title: "The position is checked", text: "The range is limited so the end effector never goes through the table." },
        { title: "The UR5 repeats the movement", text: "In RoboDK first, then with the arm." },
      ],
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
      stage: "Medidor",
      short: "Medidor",
      headline: "± 1.0 mm",
      summary:
        "You put a regular card next to the object and the app works out its real size, margin of error included.",
      detail:
        "In the sample photo it uses the card as a reference and measures the red piece: 44.1 by 28.6 mm. I'm still tuning the accuracy with real photos and getting ML-based recognition ready.",
      did: [
        "Use a regular card as the size reference",
        "Get the object's real size with OpenCV",
        "Always give the margin of error",
        "Build the Android app with Flutter",
      ],
      steps: [
        { title: "You put a card next to it", text: "Every ID-1 card is 85.60 × 53.98 mm, so it works as a ruler." },
        { title: "The app finds the card", text: "That tells it how many millimetres each pixel covers." },
        { title: "It measures the object", text: "In the example, the red piece: 44.1 × 28.6 mm, give or take 1.0 mm." },
      ],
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
      stage: "Running la Safor",
      short: "Running",
      headline: "GPX routes",
      summary:
        "It imports GPX routes, draws them on a map and works out pace, elevation and calories. There's a monthly summary with goals, notes on the map and a light or dark theme.",
      did: [
        "Import GPX routes and draw them on the map",
        "Work out pace, elevation and calories",
        "Monthly summary with goals",
        "Downloaded maps for offline use",
        "Light and dark themes",
      ],
      steps: [
        { title: "You import the route", text: "A GPX file, the format running watches and apps export." },
        { title: "You see it on the map", text: "With speed, elevation, the altitude profile and your notes." },
        { title: "You follow the month", text: "The summary adds up distance, time, elevation and calories, and compares them with your goal." },
      ],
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
      stage: "Arcade table",
      short: "Arcade",
      headline: "1st prize",
      summary:
        "A game table with an RGB LED matrix and an LCD screen. I modelled the case in SketchUp, simulated the circuit in Tinkercad and wrote Snake and Tetris in C++.",
      detail: "I made it in my last year of school, at IES La Patacona, 2023/24.",
      did: [
        "Model the case in SketchUp",
        "Simulate the circuit in Tinkercad",
        "Assemble the LED matrix, buttons and LCD screen",
        "Write Snake and Tetris in C++",
      ],
      steps: [
        { title: "The model", text: "I designed the case in SketchUp, with room for the LEDs, the buttons and the LCD." },
        { title: "The circuit", text: "I simulated it in Tinkercad before putting it together: RGB LED strips and an Arduino." },
        { title: "The games", text: "Snake and Tetris are written in C++ and play on the matrix." },
      ],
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
      stage: "F1Gest",
      short: "F1Gest",
      headline: "C# and SQL",
      summary:
        "A race control panel: you register drivers, sign them to a team, enter them in a race and log incidents so the stewards can hand out penalties.",
      detail:
        "The logic lives in a separate class library, with Entity Framework on SQL Server, and every entity has its own tests.",
      did: [
        "Register drivers and sign them to teams",
        "Enter them in races",
        "Log incidents and penalties",
        "Logic in a separate library, with tests per entity",
      ],
      steps: [
        { title: "You set up the grid", text: "Register drivers, sign them to a team and enter them in the race." },
        { title: "You log the incidents", text: "Whatever happens in the race gets recorded." },
        { title: "The stewards decide", text: "Any incident can end in a penalty." },
      ],
      facts: [],
      media: {
        admin: { label: "Administrator", alt: "F1Gest administration panel with the side actions and the table of penalised drivers" },
      },
    },
    presupuestos: {
      title: "Quotes",
      status: "In use at Navarrete Hnos Aluminio",
      kind: "A tool for an aluminium joinery shop",
      stage: "Quotes",
      short: "Quotes",
      headline: "In daily use",
      summary:
        "It prices windows, sliding doors and shutters from their measurements, keeps the customer list and produces quotes and invoices as PDF.",
      did: [
        "Price jobs from their measurements",
        "Windows, sliding doors and shutters",
        "Keep the customer list",
        "Produce quotes and invoices as PDF",
      ],
      steps: [
        { title: "You pick the product", text: "Window, sliding door or shutter, with its measurements." },
        { title: "You get the price", text: "The tool works it out and adds the line to the quote." },
        { title: "You send it to the customer", text: "As a PDF, and from there to the invoice." },
      ],
      facts: [],
      media: {
        quote: { label: "Quote", alt: "Screen of a generated quote with product lines, measurements and amounts" },
      },
    },
    noticias: {
      title: "News on Telegram",
      status: "Arrives every day at 8:00",
      kind: "Automation with n8n and Gemini",
      stage: "News",
      short: "News",
      headline: "8:00",
      summary:
        "An n8n flow reads several newspapers over RSS, drops the duplicates, asks Gemini for a summary by topic and sends it to my Telegram.",
      did: [
        "Read several newspapers over RSS",
        "Remove duplicate stories",
        "Ask Gemini for a summary by topic",
        "Send it to me on Telegram every morning",
      ],
      steps: [
        { title: "It reads the papers", text: "An n8n flow collects stories from several RSS feeds." },
        { title: "It cleans up", text: "Repeated stories are removed." },
        { title: "It summarises", text: "Gemini groups them by topic." },
        { title: "It sends it to me", text: "At 8:00 it's on my Telegram." },
      ],
      facts: [],
      media: {
        flow: { label: "Flow", alt: "Diagram of the n8n flow with RSS, filtering, Gemini and Telegram nodes" },
      },
    },
  },
  contact: {
    heading: "Write to me",
    sub: "About a project, an internship or anything you've seen here. I get it right away.",
    name: "Your name",
    reply: "Where I can reply",
    replyHint: "Email, phone or Telegram username",
    message: "Message",
    send: "Send",
    sending: "Sending",
    sent: "Message sent. I'll reply as soon as I read it.",
    another: "Write another",
    missing: "Fill in all three fields so I can reply.",
    failed: "It couldn't be sent. Try again or email me at",
  },
  notFound: {
    title: "This page doesn't exist",
    text: "The link may be mistyped, or I may have removed the page.",
    back: "Back to the home page",
  },
};

export default en;
