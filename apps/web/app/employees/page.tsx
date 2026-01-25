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
import styles from "./page.module.css";

type Employee = {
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
    programmingLanguages?: string[];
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
  feedback: {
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
const seedEmployees: Employee[] = [
  {
    company: "NTT Data",
    fullName: "Lucia Torres",
    email: "lucia.torres@example.com",
    profileImage: "/vercel.svg",
    country: "Chile",
    location: {
      region: "RM",
      city: "Santiago",
    },
    role: "Frontend Engineer",
    level: "Senior",
    businessUnit: "Digital Experience",
    yearsExperience: 8,
    assignment: {
      assigned: false,
      client: null,
    },
    skills: {
      primaryStack: {
        name: "React",
        level: 5,
      },
      databases: {
        name: "PostgreSQL",
        level: 4,
      },
      cloud: {
        name: "GCP",
        level: 4,
      },
      tools: {
        name: "Figma",
        level: 3,
      },
      frameworks: {
        name: "Next.js",
        level: 5,
      },
      projectExperience: {
        title: "Retail Ops Dashboard",
        duration: "10 months",
        industry: "Retail",
        description: "Rebuilt inventory staffing workflows and analytics.",
        logoUrl: "/vercel.svg",
        autoSynced: false,
      },
      files: {},
      timeLine: {
        title: "Checkout performance overhaul",
        summary: "Reduced TTI by 35% and improved conversion.",
        xpGained: 120,
      },
      insights: {
        skillUpdates: [
          {
            skillId: "react",
            name: "React",
            oldLevel: 4,
            newLevel: 5,
            isNew: false,
          },
          {
            skillId: "nextjs",
            name: "Next.js",
            oldLevel: 3,
            newLevel: 4,
            isNew: false,
          },
        ],
        confidenceScore: 88,
        tags: ["Performance", "Frontend"],
      },
      evidenceRef: {
        evidenceId: "evidence-001",
        rawText: "Led refactor of checkout flows and bundle split.",
        files: ["gs://sample-docs/perf-report.pdf"],
        sourceUrl: "https://jira.example.com/browse/WEB-221",
      },
      feedback: {
        id: "feedback-001",
        reviewerId: "mgr-001",
        reviewerName: "Carlos Diaz",
        reviewerRole: "Engineering Manager",
        rating: 5,
        content: "Great ownership and delivery quality.",
        createdAt: Timestamp.fromDate(new Date("2024-05-20T00:00:00Z")),
        skillsEndorsed: ["react", "nextjs", "performance"],
      },
    },
    availability: "available",
    remote: true,
    lastActive: Timestamp.fromDate(new Date("2024-06-04T10:15:00Z")),
    updatedAt: Timestamp.fromDate(new Date("2024-06-10T09:00:00Z")),
  },
];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<EmployeeDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ensureSeedEmployees = async () => {
      try {
        const seedCheck = await getDocs(
          query(collection(db, "employees"), limit(1)),
        );
        if (!seedCheck.empty) return;

        const batch = writeBatch(db);
        seedEmployees.forEach((employee, index) => {
          const employeeRef = doc(collection(db, "employees"));
          const rawProjectExperience = employee.skills?.projectExperience;
          const projectRef = rawProjectExperience
            ? doc(collection(db, "projects"))
            : null;
          const projectExperience =
            rawProjectExperience && projectRef
              ? {
                  ...rawProjectExperience,
                  id: projectRef.id,
                }
              : rawProjectExperience;
          const skills = employee.skills
            ? {
                ...employee.skills,
                projectExperience,
                feedback: employee.skills.feedback
                  ? projectRef
                    ? {
                        ...employee.skills.feedback,
                        projectId: projectRef.id,
                      }
                    : employee.skills.feedback
                  : employee.skills.feedback,
              }
            : employee.skills;

          if (projectExperience && projectRef) {
            batch.set(projectRef, {
              ...projectExperience,
              id: projectRef.id,
            });
          }

          batch.set(employeeRef, {
            ...employee,
            employeeId: employeeRef.id,
            skills,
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

            const toList = (
              value?: string[] | { name?: string },
            ): string[] =>
              Array.isArray(value)
                ? value
                : value?.name
                  ? [value.name]
                  : emptyList;

            const skills = [
              {
                label: "Languages",
                items: toList(employee.skills?.programmingLanguages),
              },
              {
                label: "Databases",
                items: toList(employee.skills?.databases),
              },
              {
                label: "Cloud",
                items: toList(employee.skills?.cloud),
              },
              {
                label: "Tools",
                items: toList(employee.skills?.tools),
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
