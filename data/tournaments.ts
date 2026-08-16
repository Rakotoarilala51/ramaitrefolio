export type Tournament = {
  name: string;
  rank: string;
  year: string;
  description: string;
};

export const tournaments: Tournament[] = [
  {
    name: "Algorithmix",
    rank: "5th place",
    year: "2025",
    description:
      "Competed against 100+ participants in an algorithmic problem-solving tournament. Ranked 5th overall.",
  },
  {
    name: "Algo Mega Event",
    rank: "5th place",
    year: "2026",
    description:
      "Finished 5th in a competitive algorithm mega event featuring rapid-fire problem-solving rounds.",
  },
];