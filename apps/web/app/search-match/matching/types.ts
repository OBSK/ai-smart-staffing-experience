export type Employee = {
  id: string;
  employeeId?: string;
  fullName?: string;
  name?: string;
  role?: string;
  profileImage?: string;
  avatarUrl?: string;
  country?: string;
  location?: {
    region?: string;
    city?: string;
  };
  yearsExperience?: number;
  availability?: string;
  assignment?: {
    assigned?: boolean;
    client?: string | null;
  };
  skillNames?: string[];
  skillCategories?: string[];
  skills?: {
    programmingLanguages?: string[];
    customSkills?: Array<{
      name: string;
      category: string;
      level: number;
    }>;
  };
};

export type Candidate = {
  id: string;
  name: string;
  role: string;
  location: string;
  experience: string;
  languages: string;
  matchScore: number;
  badge: "Premium" | "Rising Star";
  availability: "Immediate" | "2 Weeks";
  image: string;
  verified: boolean;
  rationale: string;
  strengths: string[];
  projects: { title: string; role: string }[];
  skills: any[];
};

export type QueryFilters = {
  skills: string[];
  level: string;
  minYearsExperience: number;
};
