export type Chapter = {
  id: string;
  title: string;
  years: string;
  summary: string;
};
export const chapters: Chapter[] = [
  {
    id: "early",
    title: "Early Years",
    years: "2004-2010",
    summary: "First memories and family",
  },
  {
    id: "primary",
    title: "Primary School",
    years: "2011-2017",
    summary: "Friends, school life, and growing up",
  },
  {
    id: "highschool",
    title: "High School",
    years: "2018-2021",
    summary: "Discipline, challenges, and change",
  },
  {
    id: "uni",
    title: "University",
    years: "2022- Now",
    summary: "Tech, projects, hobbies and future plans",
  },
];
