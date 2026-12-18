import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "landsiedel",
    title: "Two web platforms for a German seminar company",
    summary:
      "For a provider of seminars in Neuro-Linguistic Programming, I built and launched an online magazine in 8 languages and a seminar platform, with a Stripe payment system and an AI search. I was the company’s only developer.",
    role: "Full-stack developer (internship)",
    setting: "Landsiedel NLP Training GmbH, Germany",
    period: "January to June 2025",
    stack: ["PHP", "JavaScript", "MySQL", "Stripe API", "OpenAI API"],
    links: [
      { label: "world-of-nlp.org", href: "https://world-of-nlp.org" },
      { label: "webinar-tv.de", href: "https://webinar-tv.de" },
    ],
  },
  {
    slug: "living-architecture",
    title: "Living Architecture",
    summary:
      "A tool that records how a Python application really runs and turns its method calls into UML sequence diagrams. A four-stage filter keeps the calls that matter for the architecture and removes the noise.",
    role: "Bachelor thesis",
    setting: "Universität Rostock, Germany",
    period: "2025 to 2026",
    stack: ["Python", "FastAPI", "React", "Vite", "Docker"],
    links: [
      { label: "Code on GitHub", href: "https://github.com/miari959/living-architecture" },
    ],
  },
  {
    slug: "qutime",
    title: "QuTime: AI-based hospital shift planning",
    summary:
      "In an industry project at Universität Rostock with the healthcare start-up QuTime, I designed and built a neural network that creates monthly shift plans from staff wishes, trained on real data from University Medical Centre Rostock. In test months, it matched 78% of the shifts that the human planners had assigned.",
    role: "Model design and implementation, data preprocessing, training and testing",
    setting: "Universität Rostock, industry project with QuTime",
    period: "Winter semester 2023/24",
    stack: ["Python", "PyTorch", "pandas", "NumPy", "Docker", "Poetry"],
    links: [],
  },
];