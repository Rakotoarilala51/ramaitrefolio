export type Project = {
  title: string;
  description: string;
  href: string;
  demo?: string;
  image: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    title: "TalentLens",
    description:
      "AI-powered career copilot that analyzes CVs, matches job offers and prepares tailored interview questions.",
    href: "https://github.com/Rakotoarilala51/TalentLens",
    image: "/images/projects/talentlens.png",
    stack: ["TypeScript", "Next.js", "React", "Tailwind"],
  },
  {
    title: "Eni-Editor",
    description:
      "In-browser code editor built with Next.js and Monaco to practice algorithms and solve problems.",
    href: "https://github.com/Rakotoarilala51/Eni-Editor",
    demo: "https://eni-editor.vercel.app/",
    image: "/images/projects/enieditor.png",
    stack: ["TypeScript", "Next.js", "React"],
  },
  {
    title: "rin",
    description:
      "REST Interface Nexus — a lightweight Go library for cleaner RESTful HTTP requests with reusable clients, resources and routing.",
    href: "https://github.com/Rakotoarilala51/rin",
    image: "/images/projects/rin.png",
    stack: ["Go"],
  },
  {
    title: "forkyou",
    description:
      "CLI tool to fork GitHub repositories and create pull requests from the terminal.",
    href: "https://github.com/Rakotoarilala51/forkyou",
    image: "/images/projects/forkyou.png",
    stack: ["Go"],
  },
  {
    title: "TrustMeBro",
    description:
      "AI-powered news reader in Python with a local vector database (ChromaDB) for semantic search.",
    href: "https://github.com/Rakotoarilala51/TrustMeBro",
    image: "/images/projects/trustmebro.png",
    stack: ["Python"],
  },
  {
    title: "AirDropn't",
    description:
      "Peer-to-peer file transfer in Python — an AirDrop alternative with automatic peer discovery.",
    href: "https://github.com/Rakotoarilala51/AirDropn-t",
    image: "/images/projects/airdropnt.png",
    stack: ["Python"],
  },
  {
    title: "chatApp",
    description:
      "Full-stack real-time chat with Express, Prisma, PostgreSQL, JWT auth and Socket.io.",
    href: "https://github.com/Rakotoarilala51/chatApp",
    image: "/images/projects/chatapp.png",
    stack: ["JavaScript", "Node.js"],
  },
  {
    title: "geocall",
    description:
      "Real-time WebSocket server built with Express and Socket.io for instant messaging.",
    href: "https://github.com/Rakotoarilala51/geocall",
    image: "/images/projects/geocall.png",
    stack: ["JavaScript", "Node.js"],
  },
  {
    title: "MrLarbin",
    description:
      "AI assistant interface with a Python backend, built with React, Redux and Tailwind.",
    href: "https://github.com/Rakotoarilala51/MrLarbin",
    image: "/images/projects/mrlarbin.png",
    stack: ["JavaScript", "React", "Tailwind"],
  },
];