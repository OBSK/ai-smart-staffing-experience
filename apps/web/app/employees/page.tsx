"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Timestamp,
  collection,
  doc,
  getDocs,
  limit,
  onSnapshot,
  query,
  writeBatch,
} from "firebase/firestore";
import { db } from "../../lib/firebase";
import employeesData from "./employees.json";
import styles from "./page.module.css";

type Employee = {
  id?: string;
  employeeId?: string;
  company?: string;
  fullName?: string;
  email?: string;
  profileImage?: string;
  country?: string;
  location?: {
    region?: string;
    city?: string;
  };
  role?: string;
  level?: string;
  businessUnit?: string;
  yearsExperience?: number;
  assignment?: {
    assigned?: boolean;
    client?: string | null;
  };
  skills?: {
    primaryStack?: {
      name?: string;
      level?: number;
    };
    databases?: {
      name?: string;
      level?: number;
    };
    cloud?: {
      name?: string;
      level?: number;
    };
    tools?: {
      name?: string;
      level?: number;
    };
    frameworks: {
      name?: string;
      level?: number;
    },
    projectExperience: {
      id?: string;
      title?: string;
      duration?: string;
      industry?: string;
      description?: string;
      logoUrl?: string;
      autoSynced?: boolean
    },
    files: {

    },
    timeLine: {
      title: string;
      summary?: string;
      xpGained?: number;
    },
    insights?: {
    skillUpdates?: {
      skillId: string;
      name?: string;
      oldLevel?: number;
      newLevel?: number;
      isNew?: boolean; // New skill detected
    }[];
    confidenceScore?: number; // 0-100
    tags?: string[]; // e.g. ["High Performance", "Refactoring"]
  },
  evidenceRef?: {
    evidenceId?: string;
    rawText?: string;
    files?: string[];
    sourceUrl?: string;
  },
  feedbacks: {
    id: string;
    projectId?: string;
    reviewerId?: string;
    reviewerName?: string;
    reviewerRole?: string;
    rating?: number; // 1-5
    content?: string;
    createdAt?: Timestamp;
    skillsEndorsed?: string[]; // skill ids
  }
    
  };
  availability?: string;
  remote?: boolean;
  lastActive?: Timestamp;
  updatedAt?: Timestamp;

};

type EmployeeDoc = Employee & { id: string };

const emptyList: string[] = [];

type SeedProject = {
  idProject?: string;
  title?: string;
  description?: string;
  logoUrl?: string;
};

type SeedEmployee = {
  id?: string;
  employeeId?: string;
  projectExperience?: SeedProject[];
  assignment?: {
    assigned?: string;
    clientId?: string;
  };
  skillNames?: string[];
  role?: string;
  skills?: Employee["skills"];
  remote?: boolean;
  location?: {
    city?: string;
    region?: string;
  };
  yearsExperience?: number;
  updatedAt?: {
    seconds: number;
    nanoseconds: number;
  };
  profileImage?: string;
  lastActive?: {
    seconds: number;
    nanoseconds: number;
  };
  email?: string;
  fullName?: string;
  businessUnit?: string;
  country?: string;
  dateAdded?: {
    seconds: number;
    nanoseconds: number;
  };
  availability?: string;
  level?: string;
  company?: string;
};

const seedEmployees = employeesData as SeedEmployee[];
const feedbackContents = [
  "Great ownership and delivery quality.",
  "Strong communication and proactive updates.",
  "Delivered ahead of schedule with excellent quality.",
  "Consistently reliable and collaborative.",
  "Handled complex tasks with clarity and speed.",
];
const reviewerNames = [
  "Jorge Arturo Huima Ruiz",
  "Camila Ortega",
  "Sofia Morales",
  "Carlos Diaz",
  "Andrea Rojas",
  "Luis Navarro",
];
const reviewerRoles = ["Lider Técnico", "Engineering Manager", "Product Owner", "Tech Lead"];
const skillsEndorsedPool = [
  "Java",
  "Scrum",
  "Trabajo en equipo",
  "High performance",
  "React",
  "Node.js",
  "AWS",
  "Comunicación",
];
const projectTitles = [
  "[SDATOOL-51800] Stand In GloMo PE",
  "[SDATOOL-56111] Retail Ops Dashboard",
  "[SDATOOL-48210] Payments Modernization",
  "[SDATOOL-39220] Customer 360 Platform",
];
const projectDescriptions = [
  "Rebuilt inventory staffing workflows and analytics.",
  "Modernized core services for higher throughput.",
  "Enabled realtime insights for staffing demand.",
  "Migrated legacy workloads to cloud-native services.",
];
const projectLogos = [
  "/vercel.svg",
  "https://brandemia.org/contenido/subidas/2019/04/logo-bbva-960x640.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/5/5e/Logo_Banco_Santander.svg",
];
const clientNames = ["BBVA", "Santander", "BCP", "Scotiabank"];

const randomItem = <T,>(items: T[]) =>
  items[Math.floor(Math.random() * items.length)];
const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;
const randomId = (len = 20) => {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let out = "";
  for (let i = 0; i < len; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
};
const randomSubset = <T,>(items: T[], size: number) => {
  const shuffled = [...items].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, size);
};

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<EmployeeDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading) {
      console.log("Employees:", employees);
    }
  }, [employees, loading]);

  useEffect(() => {
    const ensureSeedEmployees = async () => {
      try {
        const seedCheck = await getDocs(
          query(collection(db, "employees"), limit(1)),
        );
        if (seedCheck.empty) {
          console.log("Employees collection empty: seeding base dataset.");
        } else {
          console.log("Employees collection has data: appending seed dataset.");
        }

        const batch = writeBatch(db);
        seedEmployees.forEach((employee) => {
          const employeeId = employee.employeeId ?? employee.id;
          const employeeRef = employeeId
            ? doc(collection(db, "employees"), employeeId)
            : doc(collection(db, "employees"));
          const resolvedEmployeeId = employeeId ?? employeeRef.id;
          console.log("Creating employee:", resolvedEmployeeId);
          const desiredProjectCount = Math.random() < 0.5 ? 1 : 2;
          const baseProjects =
            employee.projectExperience && employee.projectExperience.length > 0
              ? employee.projectExperience
              : [{}];
          const projectSeeds = Array.from({ length: desiredProjectCount }, (_, idx) => {
            const base = baseProjects[idx % baseProjects.length] ?? {};
            return base;
          });

          batch.set(employeeRef, {
            ...employee,
            employeeId: resolvedEmployeeId,
          });

          const projectIds: string[] = [];
          projectSeeds.forEach((project) => {
            const projectId = project.idProject ?? randomId();
            projectIds.push(projectId);
            const projectRef = doc(collection(db, "projects"), projectId);
            batch.set(projectRef, {
              client: employee.assignment?.clientId ?? randomId(),
              clientName: randomItem(clientNames),
              description: project.description ?? randomItem(projectDescriptions),
              id: projectId,
              logoUrl: project.logoUrl ?? randomItem(projectLogos),
              title: project.title ?? randomItem(projectTitles),
            });
          });

          const feedbackRef = doc(collection(db, "feedbacks"));
          batch.set(feedbackRef, {
            content: randomItem(feedbackContents),
            createdAt: Timestamp.fromDate(
              new Date(Date.now() - randomInt(1, 30) * 24 * 60 * 60 * 1000),
            ),
            employeeId: resolvedEmployeeId,
            projectId: projectIds[0] ?? randomId(),
            rating: randomInt(3, 5),
            reviewerId: "",
            reviewerName: randomItem(reviewerNames),
            reviewerRole: randomItem(reviewerRoles),
            skillsEndorsed: randomSubset(skillsEndorsedPool, randomInt(3, 4)),
          });
        });
        await batch.commit();
      } catch (seedError) {
        console.error("Failed to seed employees:", seedError);
      }
    };

    ensureSeedEmployees();

    const q = query(collection(db, "employees"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Employee),
        }));
        setEmployees(items);
        setError(null);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  const totalLabel = useMemo(() => {
    if (loading) return "Loading employees...";
    if (error) return "Realtime feed paused";
    return `${employees.length} profiles live`;
  }, [loading, error, employees.length]);

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <div>
            <p className={styles.kicker}>Realtime Firestore</p>
            <h1 className={styles.title}>Employee Talent Directory</h1>
            <p className={styles.subtitle}>
              Live staffing data from the <strong>employees</strong> collection.
            </p>
          </div>
          <div className={styles.status}>
            <span className={styles.pulse} aria-hidden />
            <span>{totalLabel}</span>
          </div>
        </header>

        {loading ? (
          <div className={styles.state} role="status">
            Syncing profiles...
          </div>
        ) : null}

        {error ? (
          <div className={styles.stateError} role="alert">
            {error}
          </div>
        ) : null}

        {!loading && !error && employees.length === 0 ? (
          <div className={styles.state} role="status">
            No employees found in Firestore.
          </div>
        ) : null}

        <section className={styles.grid} aria-live="polite">
          {employees.map((employee) => {
            const location = [
              employee.location?.city,
              employee.location?.region,
              employee.country,
            ]
              .filter(Boolean)
              .join(", ");
            const availability = employee.availability ?? "Unknown";
            const assignment = employee.assignment?.assigned
              ? `Assigned to ${employee.assignment.client ?? "client"}`
              : "Available";
            const remote = employee.remote ? "Remote" : "On-site";
            const experience =
              employee.yearsExperience !== undefined
                ? `${employee.yearsExperience} yrs exp`
                : "Experience n/a";

            const skills = [
              {
                label: "Languages",
                items: employee.skills?.programmingLanguages ?? emptyList,
              },
              {
                label: "Databases",
                items: employee.skills?.databases ?? emptyList,
              },
              {
                label: "Cloud",
                items: employee.skills?.cloud ?? emptyList,
              },
              {
                label: "Tools",
                items: employee.skills?.tools ?? emptyList,
              },
            ];

            return (
              <article className={styles.card} key={employee.employeeId ?? employee.id}>
                <div className={styles.cardHeader}>
                  <img
                    className={styles.avatar}
                    src={employee.profileImage || "/vercel.svg"}
                    alt={employee.fullName ?? "Employee avatar"}
                    loading="lazy"
                  />
                  <div>
                    <p className={styles.name}>{employee.fullName ?? "Unnamed profile"}</p>
                    <p className={styles.role}>
                      {employee.role ?? "Role pending"} · {employee.level ?? "Level n/a"}
                    </p>
                    <p className={styles.meta}>{employee.company ?? "Company n/a"}</p>
                  </div>
                </div>

                <div className={styles.badges}>
                  <span>{assignment}</span>
                  <span>{availability}</span>
                  <span>{remote}</span>
                  <span>{experience}</span>
                </div>

                <div className={styles.details}>
                  <div>
                    <p className={styles.detailLabel}>Location</p>
                    <p className={styles.detailValue}>{location || "Not specified"}</p>
                  </div>
                  <div>
                    <p className={styles.detailLabel}>Business Unit</p>
                    <p className={styles.detailValue}>
                      {employee.businessUnit ?? "Not specified"}
                    </p>
                  </div>
                  <div>
                    <p className={styles.detailLabel}>Email</p>
                    <p className={styles.detailValue}>{employee.email ?? "Not provided"}</p>
                  </div>
                </div>

                <div className={styles.skillGroups}>
                  {skills.map((group) => (
                    <div key={group.label} className={styles.skillGroup}>
                      <p className={styles.skillTitle}>{group.label}</p>
                      <div className={styles.skillList}>
                        {(group.items.length ? group.items : ["n/a"]).map((skill) => (
                          <span key={skill} className={styles.skillPill}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
