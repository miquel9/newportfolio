// Datos que no dependen del idioma: contacto, enlaces, stack e imágenes de cada proyecto.
// Los textos traducibles viven en ./dictionaries.

export const site = {
  name: "Miquel Navarrete",
  fullName: "Miquel Navarrete de Lanuza",
  handle: "miquel9",
  email: "miquelndl@gmail.com",
  github: "https://github.com/miquel9",
  linkedin: "https://www.linkedin.com/in/navarretedelanuza",
  url: "https://miquelnavarrete.vercel.app",
  location: "València, ES",
  coords: "39.47°N 0.38°W",
} as const;

export const projectIds = [
  "kinema",
  "medidor",
  "running",
  "arcade",
  "f1gest",
  "presupuestos",
  "noticias",
] as const;
export type ProjectId = (typeof projectIds)[number];

export type MediaKey = string;
export type Media = { key: MediaKey; src: string; w: number; h: number; srcDark?: string };

export type ProjectData = {
  id: ProjectId;
  index: string;
  stack: string[];
  media: Media[];
  /** Área de la tarjeta en el bento grid */
  area: "hero" | "tall" | "wide" | "small";
  award?: boolean;
};

export const projects: Record<ProjectId, ProjectData> = {
  kinema: {
    id: "kinema",
    index: "01",
    area: "hero",
    stack: ["Python", "OpenCV", "YOLO Pose", "RoboDK", "UR5"],
    media: [
      { key: "live", src: "/img/kinema-vivo.jpg", w: 605, h: 455 },
      { key: "calib", src: "/img/kinema.png", w: 1448, h: 1086 },
    ],
  },
  medidor: {
    id: "medidor",
    index: "02",
    area: "tall",
    stack: ["Python", "Flutter", "OpenCV", "Calibración"],
    media: [
      { key: "raw", src: "/img/medida-raw.jpg", w: 601, h: 800 },
      { key: "annotated", src: "/img/medida-anotada.jpg", w: 601, h: 800 },
    ],
  },
  running: {
    id: "running",
    index: "03",
    area: "wide",
    stack: ["Java", "JavaFX", "Scene Builder", "GPX"],
    media: [
      { key: "summary", src: "/img/running/resumen-claro.jpg", srcDark: "/img/running/resumen-oscuro.jpg", w: 1280, h: 686 },
      { key: "route", src: "/img/running/ruta-claro.jpg", srcDark: "/img/running/ruta-oscuro.jpg", w: 1280, h: 686 },
      { key: "maps", src: "/img/running/mapas-claro.jpg", srcDark: "/img/running/mapas-oscuro.jpg", w: 1280, h: 686 },
      { key: "login", src: "/img/running/login.jpg", w: 1280, h: 686 },
    ],
  },
  arcade: {
    id: "arcade",
    index: "04",
    area: "wide",
    award: true,
    stack: ["Arduino", "C++", "SketchUp", "Tinkercad"],
    media: [
      { key: "result", src: "/img/arcade/resultado.jpg", w: 1586, h: 1122 },
      { key: "model", src: "/img/arcade/modelado.jpg", w: 1586, h: 1122 },
      { key: "circuit", src: "/img/arcade/circuito.jpg", w: 1586, h: 1122 },
    ],
  },
  f1gest: {
    id: "f1gest",
    index: "05",
    area: "small",
    stack: ["C#", ".NET", "WinForms", "Entity Framework", "SQL Server"],
    media: [{ key: "admin", src: "/img/f1gest-admin.png", w: 1264, h: 812 }],
  },
  presupuestos: {
    id: "presupuestos",
    index: "06",
    area: "small",
    stack: ["React", "TypeScript", "Tailwind", "PDF"],
    media: [{ key: "quote", src: "/img/navarrete-presupuesto.png", w: 1024, h: 488 }],
  },
  noticias: {
    id: "noticias",
    index: "07",
    area: "small",
    stack: ["n8n", "Gemini", "Telegram", "JavaScript"],
    media: [{ key: "flow", src: "/img/n8n-workflow.png", w: 1024, h: 469 }],
  },
};

export const logos = [
  { name: "Python", file: "python" },
  { name: "Java", file: "openjdk" },
  { name: "TypeScript", file: "typescript" },
  { name: "JavaScript", file: "javascript" },
  { name: "React", file: "react" },
  { name: "Next.js", file: "nextdotjs" },
  { name: "Tailwind CSS", file: "tailwindcss" },
  { name: "OpenCV", file: "opencv" },
  { name: "n8n", file: "n8n" },
  { name: "Gemini", file: "googlegemini" },
  { name: "Telegram", file: "telegram" },
  { name: "Flutter", file: "flutter" },
  { name: "C#  /  .NET", file: "csharp" },
  { name: "C++", file: "cplusplus" },
  { name: "HTML5", file: "html5" },
  { name: "Git", file: "git" },
  { name: "GitHub", file: "github" },
  { name: "Linux", file: "linux" },
] as const;
