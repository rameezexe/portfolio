export type ProjectLink = { label: string; href: string };

export type Project = {
  index: string;
  dir: string;
  kind: string;
  blurb: string;
  tech: string[];
  links: ProjectLink[];
  note?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    dir: "./kitten-buddy",
    kind: "desktop app · real-time",
    blurb:
      "A cute autonomous desktop pet for couples. Your kitten roams the screen and sends hearts, visits, cuddles and messages to your partner's laptop in real time over an encrypted WebSocket relay I deployed and hardened on AWS.",
    tech: ["Electron", "Node.js", "WebSocket", "AWS EC2", "Caddy / TLS"],
    links: [
      {
        label: "download",
        href: "https://github.com/rameezexe/kitten-buddy-releases",
      },
    ],
    note: "source private",
  },
  {
    index: "02",
    dir: "./revcart",
    kind: "full-stack · microservices",
    blurb:
      "A Blinkit-style grocery delivery platform. Built first as a React + Spring Boot monolith, then re-architected into 10 Spring Cloud microservices — Eureka service discovery, an API gateway, JWT auth, a MySQL database per service, and Razorpay payments.",
    tech: ["Java 21", "Spring Boot", "Spring Cloud", "React", "MySQL", "Docker"],
    links: [
      {
        label: "microservices",
        href: "https://github.com/Virtusa-Java-FSD/RevCart-P2-E-Commerce-Grocery-Delivery-Microservices",
      },
      {
        label: "monolith · web",
        href: "https://github.com/Virtusa-Java-FSD/RevCart-P1-Monolithic-E-Commerce-Grocery-Delivery",
      },
      {
        label: "monolith · api",
        href: "https://github.com/Virtusa-Java-FSD/RevCart-P1-Monolithic-E-Commerce-Grocery-Delivery-Backend",
      },
    ],
  },
  {
    index: "03",
    dir: "./wazuh-lab",
    kind: "security · infrastructure",
    blurb:
      "A hands-on security-monitoring home lab: a Wazuh SIEM manager on AWS with agents across Mac and EC2 hosts — log collection, threat detection and alerting that mirrors real enterprise infrastructure.",
    tech: ["Wazuh", "SIEM", "AWS EC2", "Linux", "Log analysis"],
    links: [],
    note: "writeup coming",
  },
  {
    index: "04",
    dir: "./rag-assistant",
    kind: "AI · developer tooling",
    blurb:
      "A local, fully private Retrieval-Augmented Generation assistant that answers questions about a codebase — runs entirely offline with a local Ollama LLM and a ChromaDB vector store built over code embeddings.",
    tech: ["Python", "Ollama", "ChromaDB", "RAG", "Embeddings"],
    links: [],
    note: "in progress",
  },
  {
    index: "05",
    dir: "./pocketstream",
    kind: "android · media server",
    blurb:
      "A zero-install media server in your pocket. A native Android app runs an embedded HTTP server so any nearby laptop streams your phone's videos and photos straight in the browser — no app, no cable. It ships a redesigned web player, a 6-digit access code and QR pairing, HTTP-range seeking, and inline .mkv/.avi streaming via a bundled FFmpeg that remuxes on the fly.",
    tech: ["Kotlin", "Jetpack Compose", "NanoHTTPD", "FFmpeg", "Android"],
    links: [{ label: "download apk", href: "/pocketstream.apk" }],
    note: "android 9+ · sideload",
  },
];
