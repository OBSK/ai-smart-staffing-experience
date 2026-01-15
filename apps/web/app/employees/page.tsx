"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, query } from "firebase/firestore";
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
    programmingLanguages?: string[];
    databases?: string[];
    cloud?: string[];
    tools?: string[];
  };
  availability?: string;
  remote?: boolean;
};

type EmployeeDoc = Employee & { id: string };

const emptyList: string[] = [];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<EmployeeDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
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
