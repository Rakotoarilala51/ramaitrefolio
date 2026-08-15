export type Certification = {
  title: string;
  issuer: string;
  description: string;
  href?: string;
};

export const certifications: Certification[] = [
  {
    title: "React (Basic)",
    issuer: "HackerRank",
    description:
      "Covers basic React routing, rendering elements, state management, handling events, ES6 and JavaScript, and form validation.",
    href: "",
  },
  {
    title: "MITRE ATT&CK Security Stack Mappings (AWS)",
    issuer: "AttackIQ",
    description:
      "Mapping security stack coverage against the MITRE ATT&CK framework for AWS environments.",
    href: "",
  },
];