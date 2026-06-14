export type ContributionStatus = "Open" | "Merged" | "Committed";

export type Contribution = {
  repo: string;
  repoUrl: string;
  prTitle: string;
  prUrl: string;
  description: string;
  status: ContributionStatus;
};

export const contributions: Contribution[] = [
  {
    repo: "date-fns/date-fns",
    repoUrl: "https://github.com/date-fns/date-fns",
    prTitle: "Add Malagasy locales",
    prUrl: "https://github.com/date-fns/date-fns/pull/4234",
    description:
      "Added Malagasy (mg) locale support to the modern JavaScript date utility library (36k+ stars).",
    status: "Open",
  },
  {
    repo: "Tolojanahary21/Gestion_Salle-de-Classe",
    repoUrl: "https://github.com/Tolojanahary21/Gestion_Salle-de-Classe",
    prTitle: "Authentication & security",
    prUrl: "https://github.com/Tolojanahary21/Gestion_Salle-de-Classe/pull/2",
    description:
      "Implemented full authentication for a classroom management system built with Spring Boot, Spring Security, PostgreSQL and JSP.",
    status: "Merged",
  },
  {
    repo: "Tolojanahary21/CriticalPathMethod",
    repoUrl: "https://github.com/Tolojanahary21/CriticalPathMethod",
    prTitle: "Graph view",
    prUrl: "https://github.com/Tolojanahary21/CriticalPathMethod/pull/1",
    description:
      "Added a graph visualization view to the Critical Path Method planning tool built with TypeScript.",
    status: "Merged",
  },
  {
    repo: "LxrdShadow/forkyou",
    repoUrl: "https://github.com/LxrdShadow/forkyou",
    prTitle: "Refactor CLI internals",
    prUrl: "https://github.com/LxrdShadow/forkyou/pull/1",
    description:
      "Refactoring pass on a fork of the forkyou CLI to improve its internal structure.",
    status: "Merged",
  },
  {
    repo: "F-Society-Developer/refactoring-gloga",
    repoUrl: "https://github.com/F-Society-Developer/refactoring-gloga",
    prTitle: "Core refactoring",
    prUrl: "https://github.com/F-Society-Developer/refactoring-gloga",
    description:
      "Multiple commits on a Java OOP refactoring project (object model, interfaces, methods).",
    status: "Committed",
  },
];