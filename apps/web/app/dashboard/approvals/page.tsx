"use client";

import { useEffect, useMemo, useState } from "react";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { ApprovalCardSkeleton } from "../components/Skeletons";
import Pagination from "../components/Pagination";

type ApprovalCandidate = {
  id: string;
  invitationId: string;
  employeeId?: string;
  name: string;
  role: string;
  image: string | null;
  initials?: string;
  matchScore: number;
  company: string;
  dueTime: string;
  dueUrgency: "urgent" | "warning" | "normal";
  experience: string;
  location: string;
  salary: string;
  skills: { name: string; required: number; candidate: number }[];
  insights: string[];
};

type InterviewInvitation = {
  id: string;
  employeeId?: string;
  candidateName?: string;
  candidateRole?: string;
  candidateImage?: string;
  meetingDate?: string;
  meetingTime?: string;
  meetingStatus?: string;
  createdAt?: { toDate?: () => Date };
};

type EmployeeRecord = {
  id: string;
  employeeId?: string;
  fullName?: string;
  name?: string;
  role?: string;
  profileImage?: string;
  avatarUrl?: string;
  location?: {
    city?: string;
    region?: string;
  };
  country?: string;
  yearsExperience?: number;
  skillNames?: string[];
  skills?: {
    programmingLanguages?: string[];
  };
  assignment?: {
    client?: string | null;
  };
};

function SkillComparisonBar({ name, required, candidate }: { name: string; required: number; candidate: number }) {
  const isExceeding = candidate >= required;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-700 dark:text-slate-300">{name}</span>
        <div className="flex items-center gap-2">
          <span className="text-slate-400 text-[10px]">Req: {required}%</span>
          <span className={`font-bold ${isExceeding ? "text-emerald-500" : "text-amber-500"}`}>
            {candidate}%
          </span>
        </div>
      </div>
      <div className="relative h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        {/* Required threshold marker */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-slate-400 z-10"
          style={{ left: `${required}%` }}
        />
        {/* Candidate score bar */}
        <div
          className={`h-full rounded-full transition-all ${isExceeding ? "bg-emerald-500" : "bg-amber-500"}`}
          style={{ width: `${candidate}%` }}
        />
      </div>
    </div>
  );
}

export default function ApprovalsPage() {
  const [invitations, setInvitations] = useState<InterviewInvitation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvitationId, setSelectedInvitationId] = useState<string | null>(null);
  const [employeesById, setEmployeesById] = useState<Record<string, EmployeeRecord>>({});
  const [employeeError, setEmployeeError] = useState<string | null>(null);
  const [employeeLoadingId, setEmployeeLoadingId] = useState<string | null>(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);

  const buildInitials = (name: string) =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");

  const buildMatchScore = (employee?: EmployeeRecord) => {
    if (!employee) return 0;
    const experience = employee.yearsExperience ?? 0;
    const skillCount =
      employee.skillNames?.length ??
      employee.skills?.programmingLanguages?.length ??
      0;
    return Math.min(100, 60 + experience * 4 + skillCount * 2);
  };

  const buildSkills = (employee?: EmployeeRecord) => {
    const rawSkills =
      employee?.skillNames ??
      employee?.skills?.programmingLanguages ??
      [];
    return rawSkills.slice(0, 4).map((name, index) => ({
      name,
      required: 80,
      candidate: Math.min(100, 85 + index * 3),
    }));
  };

  const buildInsights = (
    invitation?: InterviewInvitation,
    employee?: EmployeeRecord,
  ) => {
    const insights: string[] = [];
    if (invitation?.meetingStatus) {
      insights.push(`Estado de reunión: ${invitation.meetingStatus}.`);
    }
    if (employee?.yearsExperience !== undefined) {
      insights.push(`${employee.yearsExperience}+ años de experiencia.`);
    }
    if (employee?.skillNames?.length) {
      insights.push(`Skills clave: ${employee.skillNames.slice(0, 3).join(", ")}.`);
    }
    return insights.length
      ? insights
      : ["Pendiente de detalles del perfil del empleado."];
  };

  const buildLocation = (employee?: EmployeeRecord) => {
    if (!employee) return "Ubicación pendiente";
    const locationParts = [
      employee.location?.city,
      employee.location?.region,
      employee.country,
    ].filter(Boolean);
    return locationParts.length ? locationParts.join(", ") : "Ubicación pendiente";
  };

  const buildCandidate = (
    invitation: InterviewInvitation,
    employee?: EmployeeRecord,
  ): ApprovalCandidate => {
    const name =
      employee?.fullName ?? employee?.name ?? invitation.candidateName ?? "Sin nombre";
    const role =
      employee?.role ?? invitation.candidateRole ?? "Rol pendiente";
    const image =
      employee?.profileImage ??
      employee?.avatarUrl ??
      invitation.candidateImage ??
      null;
    const matchScore = buildMatchScore(employee);
    const experience = employee?.yearsExperience
      ? `${employee.yearsExperience}+ Years`
      : "N/A";
    const company = employee?.assignment?.client ?? "Interview Invitation";
    const dueTime = invitation.meetingStatus ?? "Pendiente";
    const salary = "N/A";

    return {
      id: invitation.id,
      invitationId: invitation.id,
      employeeId: invitation.employeeId,
      name,
      role,
      image,
      initials: image ? undefined : buildInitials(name),
      matchScore,
      company,
      dueTime,
      dueUrgency: "normal",
      experience,
      location: buildLocation(employee),
      salary,
      skills: buildSkills(employee),
      insights: buildInsights(invitation, employee),
    };
  };

  useEffect(() => {
    setLoading(true);
    const invitationsRef = collection(db, "interviewInvitations");
    const unsubscribe = onSnapshot(invitationsRef, (snapshot) => {
      const items = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...(docSnap.data() as Omit<InterviewInvitation, "id">),
      }));
      setInvitations(items);
      setLoading(false);
      if (!items.length) {
        setSelectedInvitationId(null);
        return;
      }
      const stillExists = selectedInvitationId
        ? items.some((item) => item.id === selectedInvitationId)
        : false;
      if (!selectedInvitationId || !stillExists) {
        setSelectedInvitationId(items[0]!.id);
      }
    });
    return () => unsubscribe();
  }, [selectedInvitationId]);

  const approvalQueue = useMemo(
    () =>
      invitations.map((invitation) =>
        buildCandidate(
          invitation,
          invitation.employeeId ? employeesById[invitation.employeeId] : undefined,
        ),
      ),
    [invitations, employeesById],
  );

  // Pagination logic
  const totalPages = Math.ceil(approvalQueue.length / itemsPerPage);
  const paginatedQueue = approvalQueue.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset to first page when data changes
  useEffect(() => {
    setCurrentPage(1);
  }, [itemsPerPage]);

  const selectedInvitation = useMemo(
    () =>
      invitations.find((invitation) => invitation.id === selectedInvitationId) ??
      invitations[0] ??
      null,
    [invitations, selectedInvitationId],
  );

  const selectedEmployee = selectedInvitation?.employeeId
    ? employeesById[selectedInvitation.employeeId]
    : undefined;

  const selectedCandidate = selectedInvitation
    ? buildCandidate(selectedInvitation, selectedEmployee)
    : null;

  const loadEmployee = async (employeeId: string) => {
    if (employeesById[employeeId]) return;
    setEmployeeLoadingId(employeeId);
    setEmployeeError(null);
    try {
      const employeeRef = doc(db, "employees", employeeId);
      const employeeSnap = await getDoc(employeeRef);
      if (employeeSnap.exists()) {
        setEmployeesById((prev) => ({
          ...prev,
          [employeeId]: { id: employeeSnap.id, ...(employeeSnap.data() as EmployeeRecord) },
        }));
        return;
      }

      const employeeQuery = query(
        collection(db, "employees"),
        where("employeeId", "==", employeeId),
      );
      const querySnap = await getDocs(employeeQuery);
      if (!querySnap.empty) {
        const docSnap = querySnap.docs[0]!;
        setEmployeesById((prev) => ({
          ...prev,
          [employeeId]: { id: docSnap.id, ...(docSnap.data() as EmployeeRecord) },
        }));
      } else {
        setEmployeeError("No se encontró el empleado.");
      }
    } catch (error) {
      console.error("Failed to load employee:", error);
      setEmployeeError("No se pudo cargar la información del empleado.");
    } finally {
      setEmployeeLoadingId(null);
    }
  };

  const urgencyColors = {
    urgent: "text-red-500",
    warning: "text-amber-500",
    normal: "text-slate-400",
  };

  return (
    <main className="flex-1 max-w-[1600px] mx-auto w-full px-8 py-8 flex gap-8 h-[calc(100vh-80px)]">
      <style>{`
        .glass-morphism{background: rgba(255,255,255,0.7);backdrop-filter: blur(12px);-webkit-backdrop-filter: blur(12px);border:1px solid rgba(255,255,255,0.4);}
        .hero-glow{box-shadow:0 0 40px rgba(0,86,210,0.08);}
        .btn-glow{box-shadow:0 8px 24px rgba(0,86,210,0.25);}
        .custom-scrollbar::-webkit-scrollbar{width:4px}.custom-scrollbar::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.05);border-radius:20px}
      `}</style>
      {/* Sidebar - Action Queue */}
      <aside className="w-80 flex flex-col gap-6 shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">
            Action Queue
          </h2>
          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-full">
            {approvalQueue.length} Pending
          </span>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-2">
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="w-full p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-200 dark:bg-slate-700" />
                    <div className="space-y-2">
                      <div className="h-4 w-32 bg-slate-200 dark:bg-slate-700 rounded" />
                      <div className="h-3 w-24 bg-slate-200 dark:bg-slate-700 rounded" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : approvalQueue.length === 0 ? (
            <div className="text-center py-12">
              <span className="material-symbols-outlined text-5xl text-slate-300 dark:text-slate-700">
                inbox
              </span>
              <p className="text-slate-500 font-medium mt-3">No hay aprobaciones pendientes</p>
            </div>
          ) : (
            <>
              {paginatedQueue.map((candidate) => (
                <button
                  key={candidate.id}
                  onClick={() => {
                    setSelectedInvitationId(candidate.invitationId);
                    if (candidate.employeeId) {
                      void loadEmployee(candidate.employeeId);
                    }
                  }}
                  className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer ${
                    selectedCandidate?.id === candidate.id
                      ? "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-blue-500/5 ring-1 ring-blue-500/10"
                      : "bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/50 hover:bg-white dark:hover:bg-slate-900"
                  }`}
                >
                  <div className={`flex items-center gap-4 mb-4 ${selectedCandidate?.id !== candidate.id ? "opacity-70" : ""}`}>
                    <div className="relative">
                      {candidate.image ? (
                        <img
                          alt={candidate.name}
                          className={`w-12 h-12 rounded-xl object-cover ${
                            selectedCandidate?.id === candidate.id ? "ring-2 ring-blue-500/20" : ""
                          }`}
                          src={candidate.image}
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center font-bold text-xs">
                          {candidate.initials}
                        </div>
                      )}
                      {selectedCandidate?.id === candidate.id && candidate.dueUrgency === "urgent" && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-slate-900" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{candidate.name}</h3>
                      <p className="text-[11px] font-medium text-slate-500">{candidate.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-50 dark:border-slate-800">
                    <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 uppercase">
                      <span className="material-symbols-outlined text-xs">domain</span>
                      {candidate.company}
                    </span>
                    <span className={`text-[10px] font-black uppercase tracking-tighter ${urgencyColors[candidate.dueUrgency]}`}>
                      {candidate.dueTime}
                    </span>
                  </div>
                </button>
              ))}
              {/* Pagination for sidebar */}
              {totalPages > 1 && (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      ←
                    </button>
                    <span className="text-slate-500 font-semibold">
                      {currentPage} / {totalPages}
                    </span>
                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      →
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6 min-w-0 overflow-y-auto custom-scrollbar pb-32">
        {!selectedCandidate ? (
          <div className="glass-morphism rounded-[2.5rem] p-8 hero-glow relative overflow-hidden">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              No hay invitaciones pendientes
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Cuando existan nuevas interviewInvitations aparecerán aquí en tiempo real.
            </p>
          </div>
        ) : (
        <>
        {/* Candidate Hero Card */}
        <div className="glass-morphism rounded-[2.5rem] p-8 hero-glow relative overflow-hidden">
          {/* Match Score */}
          <div className="absolute top-0 right-0 p-8">
            <div className="text-center">
              <div className="text-[10px] font-black text-blue-600/60 uppercase tracking-widest mb-1">Match Score</div>
              <div className="text-5xl font-black text-slate-900 dark:text-white">{selectedCandidate.matchScore}<span className="text-blue-600 text-3xl">%</span></div>
            </div>
          </div>

          {/* Candidate Info */}
          <div className="flex items-start gap-8 relative z-10">
            <div className="relative">
              {selectedCandidate.image ? (
                <img
                  alt={selectedCandidate.name}
                  className="w-32 h-32 rounded-3xl object-cover shadow-2xl ring-4 ring-white dark:ring-slate-800"
                  src={selectedCandidate.image}
                />
              ) : (
                <div className="w-32 h-32 rounded-3xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center font-bold text-3xl shadow-2xl ring-4 ring-white dark:ring-slate-800">
                  {selectedCandidate.initials}
                </div>
              )}
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1.5 rounded-xl border-4 border-white dark:border-slate-900">
                <span className="material-symbols-outlined text-base font-bold">verified</span>
              </div>
            </div>
            <div className="pt-2">
              <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                {selectedCandidate.name}
              </h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-lg font-medium text-blue-600">{selectedCandidate.role}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-bold text-slate-600 dark:text-slate-300">
                  <span className="material-symbols-outlined text-sm">domain</span>
                  {selectedCandidate.company}
                </div>
              </div>
              <div className="flex gap-8">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Experience</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{selectedCandidate.experience}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Location</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{selectedCandidate.location}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expected Salary</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{selectedCandidate.salary}</span>
                </div>
              </div>
              {employeeLoadingId === selectedCandidate.employeeId ? (
                <p className="mt-4 text-xs text-slate-400">
                  Cargando información del empleado...
                </p>
              ) : null}
              {employeeError ? (
                <p className="mt-2 text-xs text-amber-500">{employeeError}</p>
              ) : null}
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="flex-1 flex gap-8 min-h-0">
          {/* Matching Insights Comparison - Client's Need & AI Verified */}
          <div className="flex-[1.5] space-y-8">
            <div>
              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em] mb-6 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-slate-200" />
                Matching Insights Comparison
              </h4>
              <div className="space-y-6">
                <div className="glass-morphism rounded-3xl p-6 border-l-4 border-l-slate-400/30">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="material-symbols-outlined text-slate-400 text-xl">record_voice_over</span>
                    <h5 className="text-xs font-black text-slate-500 uppercase tracking-wider">Client's Strategic Need</h5>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed font-medium">"We urgently need a specialist who can navigate <span className="text-slate-900 dark:text-white font-bold underline decoration-slate-300">complex PCI-DSS audits</span>. Our next migration involves Kafka clusters at scale within a tier-1 banking environment."</p>
                </div>
                <div className="glass-morphism rounded-3xl p-6 border-l-4 border-l-blue-500 shadow-xl shadow-blue-500/5 bg-gradient-to-br from-white to-blue-50/30 dark:from-slate-900 dark:to-blue-950/20">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="material-symbols-outlined text-blue-500 text-xl">auto_awesome</span>
                    <h5 className="text-xs font-black text-blue-600 uppercase tracking-wider">AI Verified Matching</h5>
                  </div>
                  <p className="text-slate-800 dark:text-slate-200 text-base leading-relaxed mb-6">
                    {selectedCandidate.name} está en revisión para aprobación. Los detalles del match se actualizan en tiempo real cuando se completa la validación del perfil.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedCandidate.skills.map((s) => (
                      <span key={s.name} className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 text-[11px] font-bold text-emerald-600 flex items-center gap-1.5"><span className="material-symbols-outlined text-[14px]">verified</span> {s.name.toUpperCase()}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Insights (kept below) */}
            <div className="pb-34">
              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em] mb-6 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-slate-200" />
                AI Highlighted Insights
              </h4>
              <div className="glass-panel rounded-3xl p-6 space-y-4">
                {selectedCandidate.insights.map((insight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[var(--ntt-blue)] text-lg shrink-0">auto_awesome</span>
                    <p className="text-sm text-slate-700 dark:text-slate-300">{insight}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Meeting Logistics + Documentation (HTML) */}
          <div className="w-98 space-y-6">
            <div className="glass-morphism rounded-3xl p-6 space-y-5">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><span className="material-symbols-outlined text-base">calendar_today</span> Meeting Logistics</h4>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
                <p className="text-[11px] font-bold text-blue-600 uppercase mb-2">Next Availability</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white mb-4">
                  {selectedInvitation?.meetingDate ?? "Pendiente"}{" "}
                  {selectedInvitation?.meetingTime ? `• ${selectedInvitation.meetingTime}` : ""}
                </p>
                <p className="text-[11px] font-semibold text-slate-500">
                  {selectedInvitation?.meetingStatus ?? "Pendiente de aprobación"}
                </p>
                <div className="flex flex-col gap-2">
                  <button className="w-full py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-blue-500 transition-all flex items-center justify-center gap-2"><span className="material-symbols-outlined text-base">schedule</span> View All 3 Slots</button>
                </div>
              </div>
            </div>
            <div className="glass-morphism rounded-3xl p-6 space-y-4">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><span className="material-symbols-outlined text-base">folder_open</span> Documentation</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-slate-200/40 dark:border-slate-800/40 hover:bg-white transition-all cursor-pointer group">
                  <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center"><span className="material-symbols-outlined text-lg">picture_as_pdf</span></div><span className="text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-blue-600">Executive_CV.pdf</span></div>
                  <span className="material-symbols-outlined text-slate-400 text-lg">download</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-slate-200/40 dark:border-slate-800/40 hover:bg-white transition-all cursor-pointer group">
                  <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center"><span className="material-symbols-outlined text-lg">description</span></div><span className="text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-blue-600">Technical_Evaluation.xlsx</span></div>
                  <span className="material-symbols-outlined text-slate-400 text-lg">download</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        </>
        )}
      </div>

      {/* Fixed bottom action bar */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-full max-w-4xl px-8 z-[100]">
        <div className="glass-morphism rounded-[2rem] p-4 shadow-2xl shadow-blue-900/20 border border-white/60 flex items-center justify-between">
          <button className="px-8 py-4 rounded-2xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 font-bold text-sm transition-all flex items-center gap-2"><span className="material-symbols-outlined text-lg">cancel</span> Reject Match</button>
          <div className="flex items-center gap-8">
            <div className="hidden md:block text-right"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Confirmation Step</p><p className="text-xs font-bold text-slate-600 dark:text-slate-300">Invite to Client Sync</p></div>
            <button className="px-10 py-4 bg-[var(--ntt-blue)] hover:bg-blue-700 text-white rounded-2xl font-bold text-sm btn-glow flex items-center gap-3 transition-all transform hover:scale-[1.02] active:scale-[0.98]"><span className="material-symbols-outlined text-xl">event_available</span> Approve &amp; Generate Meeting</button>
          </div>
        </div>
      </div>

      {/* Decorative background blobs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-400/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-400/5 rounded-full blur-[120px]"></div>
      </div>
    </main>
  );
}
