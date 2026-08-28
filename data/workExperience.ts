export type WorkExperience = {
  title: string;
  company: string;
  location: string;
  period: string;
  logo: string;
  bullets: string[];
};

export const workExperience: WorkExperience[] = [
  {
    title: "Full-Stack Developer Intern",
    company: "Akata Goavana",
    location: "Fianarantsoa, Madagascar",
    period: "Sep 2025 - Aug 2026",
    logo: "/images/logos/akata.png",
    bullets: [
      "Worked on internal projects and supported client projects",
      "Built and improved features across the whole stack",
      "Worked with React, Next.js, NestJS, MongoDB, Laravel and React Native",
    ],
  },
  {
    title: "Software Developer Intern",
    company: "NJCam",
    location: "Madagascar",
    period: "Sep 2024 - Dec 2024",
    logo: "/images/logos/njcam.png",
    bullets: [
      "Built a collaboration platform for car renters",
      "Developed it with React on the frontend and Node.js on the backend",
      "Worked through the full development cycle with the team",
    ],
  },
];