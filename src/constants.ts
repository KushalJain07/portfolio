import { NavLink } from './types/nav';
import { ProjectType } from "./types/project";

export const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const linksInfo: NavLink[] = [
  { title: "About", path: "#about" },
  { title: "Skills", path: "#skills" },
  { title: "Projects", path: "#projects" },
  { title: "Contact", path: "#contact" }
];export const projectsData: ProjectType[] = [
  {
    imgSrc: "src/assets/retireright.png",
    imgAlt: "RetireRight AI screenshot",
    id: 1,
    title: "RetireRight AI - will your plan work?",
    description:
      "A retirement planning tool that uses statistics to estimate how likely your plan is to succeed, highlighting risks so you know what to act on.",
    demo: "https://acm-hacks-2027.onrender.com",
    github: "https://github.com/KushalJain07/acm-hacks-2027",
    technologies: ["AI", "Statistics"],
    ariaLabel: {
      demo: "View RetireRight AI live demo",
      github: "View RetireRight AI source code on GitHub"
    }
  },
  {
    imgSrc: "src/assets/vaahanrasid.png",
    imgAlt: "VaahanRasid app screenshot",
    id: 2,
    title: "VaahanRasid - React Native app",
    description:
      "An app live on the Play Store. During my internship at Code Celestial I worked mainly on its frontend, building creative and interactive screens.",
    demo: "https://play.google.com/store/apps/details?id=com.vahanrasid&hl=en_IN",
    github: "",
    technologies: ["React Native"],
    ariaLabel: {
      demo: "View VaahanRasid on the Play Store",
      github: "Source code is private"
    }
  },
  {
    imgSrc: "src/assets/ingres.png",
    imgAlt: "Ingres 2.0 screenshot",
    id: 3,
    title: "Ingres 2.0 - ask groundwater data questions",
    description:
      "Built for Smart India Hackathon 2025 on a Central Ground Water Board problem statement. It lets you query years of groundwater spreadsheets in plain English: an LLM writes the SQL, Postgres runs it and a response model explains the result, with RAG for grounding. I worked on the SQL pipeline and the RAG grounding.",
    demo: "https://www.scribd.com/document/941389935/Rough",
    github: "https://github.com/Shivam10-7/Ingres-2.0",
    technologies: ["LLM", "RAG", "SQL", "PostgreSQL"],
    ariaLabel: {
      demo: "View Ingres 2.0 live demo",
      github: "View Ingres 2.0 source code on GitHub"
    }
  },
  {
    imgSrc: "src/assets/relay.png",
    imgAlt: "Relay screenshot",
    id: 4,
    title: "Relay - payment webhook event generator",
    description:
      "A payment simulation I built to learn backend development. It generates success and failure events through Express routes, triggered from a simple web page, to explore how payment webhooks work.",
    demo: "YOUR_RELAY_DEMO_URL",
    github: "https://github.com/KushalJain07/stripe-webhook-clone",
    technologies: ["Node.js", "TypeScript", "Express"],
    ariaLabel: {
      demo: "View Relay live demo",
      github: "View Relay source code on GitHub"
    }
  }
];