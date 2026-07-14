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
];