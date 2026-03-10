export type Project = {
  title: string;
  description: string;
  href: string;
  image: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    title: "Algochurn",
    description:
      "A web app that allows users to practice for front-end and UI interviews.",
    href: "https://algochurn.com",
    image: "/images/projects/algochurn.png",
    stack: ["Next.js", "Tailwind", "TypeScript", "React"],
  },
  {
    title: "Aceternity",
    description:
      "A web design and development agency that gets the job done. Somehow.",
    href: "https://aceternity.com",
    image: "/images/projects/aceternity.png",
    stack: ["Next.js", "Tailwind", "TypeScript", "React"],
  },
  {
    title: "Tailwind Master Kit",
    description:
      "Buy premium tailwind components and templates for your next project.",
    href: "https://tailwindmasterkit.com",
    image: "/images/projects/tailwindmasterkit.png",
    stack: ["Next.js", "Tailwind", "TypeScript", "React"],
  },
  {
    title: "Box Shadows",
    description:
      "Copy and paste beautiful box shadows that stand out for your next project.",
    href: "https://manuarora.in/boxshadows",
    image: "/images/projects/boxshadows.png",
    stack: ["Next.js", "Tailwind", "TypeScript", "React"],
  },
  {
    title: "PlaceholderTech",
    description:
      "Your one-stop shop for web app needs tailored to your requirements.",
    href: "https://placeholdertech.in",
    image: "/images/projects/placeholdertech.png",
    stack: ["Next.js", "Tailwind", "TypeScript", "React"],
  },
];