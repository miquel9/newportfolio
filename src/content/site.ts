// Datos que no cambian con el idioma. Los textos están en ./dictionaries.

export const site = {
  name: "Miquel Navarrete",
  fullName: "Miquel Navarrete de Lanuza",
  handle: "miquel9",
  email: "miquelndl@gmail.com",
  github: "https://github.com/miquel9",
  linkedin: "https://www.linkedin.com/in/navarretedelanuza",
  url: "https://miquelnavarrete.vercel.app",
} as const;

export const projectIds = ["kinema", "medidor", "running", "arcade", "f1gest", "presupuestos", "noticias"] as const;
export type ProjectId = (typeof projectIds)[number];

export type Media = { key: string; src: string; w: number; h: number; srcDark?: string };

export type ProjectData = {
  id: ProjectId;
  stack: string[];
  media: Media[];
  award?: boolean;
};

export const projects: Record<ProjectId, ProjectData> = {
  kinema: {
    id: "kinema",
    stack: ["Python", "OpenCV", "YOLO Pose", "RoboDK", "UR5"],
    media: [
      { key: "live", src: "/img/kinema-vivo.jpg", w: 605, h: 455 },
      { key: "calib", src: "/img/kinema.png", w: 1448, h: 1086 },
    ],
  },
  medidor: {
    id: "medidor",
    stack: ["Python", "Flutter", "OpenCV"],
    media: [
      { key: "raw", src: "/img/medida-raw.jpg", w: 601, h: 800 },
      { key: "annotated", src: "/img/medida-anotada.jpg", w: 601, h: 800 },
    ],
  },
  running: {
    id: "running",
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
    stack: ["C#", ".NET", "Entity Framework", "SQL Server"],
    media: [{ key: "admin", src: "/img/f1gest-admin.png", w: 1264, h: 812 }],
  },
  presupuestos: {
    id: "presupuestos",
    stack: ["React", "TypeScript", "Tailwind"],
    media: [{ key: "quote", src: "/img/navarrete-presupuesto.png", w: 1024, h: 488 }],
  },
  noticias: {
    id: "noticias",
    stack: ["n8n", "Gemini", "Telegram"],
    media: [{ key: "flow", src: "/img/n8n-workflow.png", w: 1024, h: 469 }],
  },
};

export const stackGroupIds = ["languages", "vision", "web", "tools"] as const;
export type StackGroupId = (typeof stackGroupIds)[number];

export const stack: Record<StackGroupId, string[]> = {
  languages: ["Python", "Java", "C#", "C++", "TypeScript", "JavaScript"],
  vision: ["OpenCV", "YOLO", "Gemini", "n8n"],
  web: ["React", "Next.js", "Tailwind CSS", "Flutter"],
  tools: ["Git", "GitHub", "Linux", "Arduino"],
};
