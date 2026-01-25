export type SkillCategory = string;

export type SkillCategoryOption = {
  id: string;
  value: SkillCategory;
  label: string;
};

export type SkillTag = {
  name: string;
  level: number;
  category: SkillCategory;
  idCategory?: string;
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
