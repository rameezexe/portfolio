export type ProjectLink = { label: string; href: string };

export type Project = {
  index: string;
  name: string;
  summary: string;
  action: string;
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
    name: "Kitten Buddy",
    summary:
      "A desktop pet that carries messages between two laptops in real time.",
    action: "Releases",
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
    name: "RevCart",
    summary:
      "A grocery delivery platform with Razorpay checkout and ten Spring Cloud services.",
    action: "Source",
    dir: "./revcart",
    kind: "full-stack · microservices",
    blurb:
      "A Blinkit-style grocery delivery platform. Built first as a React + Spring Boot monolith, then re-architected into 10 Spring Cloud microservices — Eureka service discovery, an API gateway, JWT auth, a MySQL database per service, and Razorpay payments.",
    tech: [
      "Java 21",
      "Spring Boot",
      "Spring Cloud",
      "React",
      "MySQL",
      "Docker",
    ],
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
    name: "Wazuh lab",
    summary:
      "An AWS monitoring lab that collects logs and flags suspicious activity across devices.",
    action: "Home lab",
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
    name: "Local code assistant",
    summary:
      "An offline tool for asking questions about a codebase using Ollama and ChromaDB.",
    action: "In progress",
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
    name: "PocketStream",
    summary:
      "Stream videos from Android to a nearby browser with QR pairing and a six-digit code.",
    action: "Android APK",
    dir: "./pocketstream",
    kind: "android · media server",
    blurb:
      "A zero-install media server in your pocket. A native Android app runs an embedded HTTP server so any nearby laptop streams your phone's videos and photos straight in the browser — no app, no cable. It ships a redesigned web player, a 6-digit access code and QR pairing, HTTP-range seeking, and inline .mkv/.avi streaming via a bundled FFmpeg that remuxes on the fly.",
    tech: ["Kotlin", "Jetpack Compose", "NanoHTTPD", "FFmpeg", "Android"],
    links: [{ label: "download apk", href: "/pocketstream.apk" }],
    note: "android 9+ · sideload",
  },
];

export const showcase = [
  {
    name: "SR Jewellers",
    image: "sr.webp",
    repo: "sr-jewellers",
    site: "https://sr-jewellers-zeta.vercel.app",
    kind: "E-commerce",
    tech: ["Next.js", "Prisma"],
    blurb:
      "Customers can browse jewellery by category and check out online. The shop team manages products and orders in a private dashboard.",
  },
  {
    name: "Taal",
    image: "taal.png",
    repo: "taal",
    site: "https://taal.taal-app.workers.dev",
    kind: "Android app",
    tech: ["Kotlin", "Jetpack Compose"],
    blurb:
      "Runners can keep their phone in a pocket. Taal reads a Bluetooth heart monitor and vibrates when they drift outside their target zone.",
  },
  {
    name: "Shai Beauty Kids",
    image: "shai.webp",
    repo: "shaibeautykids",
    site: "https://shaibeautykids.vercel.app",
    kind: "Brand website",
    tech: ["Next.js", "Prisma"],
    blurb:
      "A playful skincare site where parents can explore the range, switch between popular and new products, and find where to buy them.",
  },
  {
    name: "My Pehchan",
    image: "pehchan.webp",
    repo: "mypehchan",
    site: "https://mypehchan.vercel.app",
    kind: "Product catalogue",
    tech: ["Next.js", "UploadThing"],
    blurb:
      "A storefront prototype that groups personalised merchandise by category, from printed clothing to corporate gift sets.",
  },
  {
    name: "MJK",
    image: "mjk.webp",
    repo: "mjk-ngo",
    site: "https://mjk-ngo.vercel.app",
    kind: "Nonprofit website",
    tech: ["Next.js", "React"],
    blurb:
      "A public home for Maharastra Janavikas Kendra’s tuberculosis care programmes, with educational resources, an activity gallery and contact details.",
  },
];
