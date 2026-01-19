export type SkillTag = {
  name: string;
  level: number;
  category: "primary" | "cloud" | "framework";
};

export type ModalState =
  | "none"
  | "analyzing"
  | "reviewing"
  | "skills"
  | "addSkill"
  | "projects"
  | "addProject";

export type ProjectExperience = {
  id: string;
  title: string;
  duration: string;
  industry: string;
  description: string;
  logoUrl: string;
  autoSynced?: boolean;
};
