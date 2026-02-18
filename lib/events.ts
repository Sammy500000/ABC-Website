export interface EventItem {
  id: string;
  title: string;
  category: string;
  date: string;
  description: string;
  poster: string;
  gallery: string[];
}

export const eventsData: EventItem[] = [
  {
    id: "plasmyth",
    title: "Plasmyth",
    category: "Ideathon",
    date: "July 31 – Aug 1, 2025",
    description:
      "A two-day ideathon inspired by iGEM workflows where teams ideated, validated, and pitched synthetic biology solutions.",
    poster: "/Events/plasmyth/1.webp",
    gallery: ["/Events/plasmyth/1.webp", "/Events/plasmyth/2.webp", "/Events/plasmyth/3.webp"],
  },
  {
    id: "alphaforge",
    title: "AlphaForge 2.0",
    category: "Hackathon",
    date: "March 25–27, 2025",
    description:
      "A multi-day biotech innovation sprint where students developed and presented impactful prototypes to expert judges.",
    poster: "/Events/alphaforge/1.webp",
    gallery: ["/Events/alphaforge/1.webp", "/Events/alphaforge/2.webp", "/Events/alphaforge/3.webp"],
  },
  {
    id: "hack-a-pill",
    title: "Hack-a-Pill",
    category: "Workshop",
    date: "February 4, 2025",
    description:
      "Hands-on workshop exploring AI/ML applications in drug discovery, from descriptors to predictive workflows.",
    poster: "/Events/hack-a-pill/1.webp",
    gallery: ["/Events/hack-a-pill/1.webp", "/Events/hack-a-pill/2.webp", "/Events/hack-a-pill/3.webp"],
  },
  {
    id: "project-2039",
    title: "Project 2039",
    category: "Hackathon",
    date: "2025",
    description:
      "Future-facing hackathon challenging teams to design biotechnology solutions for the needs of 2039.",
    poster: "/Events/project2039/1.webp",
    gallery: ["/Events/project2039/1.webp", "/Events/project2039/2.webp", "/Events/project2039/3.webp"],
  },
  {
    id: "debduel",
    title: "DebDuel",
    category: "Debate",
    date: "November 13, 2024",
    description:
      "Rapid-format biotech ethics and policy debate sharpening critical thinking and evidence-driven communication.",
    poster: "/Events/debduel/1.webp",
    gallery: ["/Events/debduel/1.webp", "/Events/debduel/2.webp", "/Events/debduel/3.webp"],
  },
  {
    id: "proteoprediction",
    title: "Proteoprediction",
    category: "Workshop",
    date: "November 8, 2024",
    description:
      "Computational biology workshop covering sequence analysis, protein prediction, and ML-assisted interpretation.",
    poster: "/Events/proteoprediction/1.webp",
    gallery: [
      "/Events/proteoprediction/1.webp",
      "/Events/proteoprediction/2.webp",
      "/Events/proteoprediction/3.webp",
    ],
  },
];
