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
    title: "Software Engineer Intern",
    company: "Akata Goavana",
    location: "Fianarantsoa, Madagascar",
    period: "Sep 2025 - Aug 2026",
    logo: "/images/logos/akata.png",
    bullets: [
      "Worked on the Akata Goavana team",
      "Developed a mobile application for managing personal finances",
      "Built a new feature that allowed users to listen to music while they were sleeping",
    ],
  },
  {
    title: "Staff Software Engineer",
    company: "Google",
    location: "Mountain View, CA",
    period: "Sep 2025 - Aug 2026",
    logo: "/images/logos/google.png",
    bullets: [
      "Led the frontend infrastructure team for Google Meet",
      "Shipped a WebGPU powered rendering engine used by 1M+ users",
      "Mentored 12 engineers towards senior level",
    ],
  },
  {
    title: "Software Engineer II",
    company: "Microsoft",
    location: "Redmond, WA",
    period: "Jan 2023 - Jun 2023",
    logo: "/images/logos/microsoft.png",
    bullets: [
      "Worked on the Edge browser's Chromium fork",
      "Improved V8 garbage collection pause times by 40%",
      "Open sourced internal tooling adopted by 5 engineering teams",
    ],
  },
  {
    title: "Senior Frontend Engineer",
    company: "Netflix",
    location: "Los Gatos, CA",
    period: "Jul 2023 - Present",
    logo: "/images/logos/netflix.png",
    bullets: [
      "Owned the Netflix Kids profile experience",
      "Reduced cold-start time of the streaming player bundle by 30%",
      "Built the runtime API client used across the whole app",
    ],
  },
];