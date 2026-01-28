"use client";

import { useState, type ChangeEvent, type DragEvent } from "react";
import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import Modal from "../../../components/Modal";
import { db } from "../../../lib/firebase";

interface ScheduleInterviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidateId: string;
  candidateName: string;
  candidateRole: string;
  candidateImage: string;
}

export default function ScheduleInterviewModal({
  isOpen,
  onClose,
  candidateId,
  candidateName,
  candidateRole,
  candidateImage,
}: ScheduleInterviewModalProps) {
  const [selectedDate, setSelectedDate] = useState<number>(7);
  const [selectedMonth, setSelectedMonth] = useState("August 2024");
  const [selectedTime, setSelectedTime] = useState<string | null>(
    "11:15 AM — 12:00 PM"
  );
  const [documents, setDocuments] = useState<
    { id: string; file: File }[]
  >([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(
    null,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [successPayload, setSuccessPayload] = useState<{
    meetingDate: string;
    meetingTime: string;
    meetingLink: string;
  } | null>(null);
  const MAX_FILE_SIZE = 10 * 1024 * 1024;

  const createDocumentId = () => {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  };

  const addDocuments = (files: FileList | File[]) => {
    const nextFiles = Array.from(files);
    const oversized = nextFiles.find(
      (file) => file.size > MAX_FILE_SIZE,
    );
    if (oversized) {
      setErrorMessage(
        `El archivo "${oversized.name}" supera el límite de 10MB.`,
      );
      return;
    }
    setErrorMessage(null);
    setDocuments((prev) => [
      ...prev,
      ...nextFiles.map((file) => ({
        id: createDocumentId(),
        file,
      })),
    ]);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files?.length) return;
    addDocuments(event.target.files);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    if (!event.dataTransfer.files?.length) return;
    addDocuments(event.dataTransfer.files);
  };

  const handleRemoveDocument = (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
  };

  const handleConfirm = async () => {
    if (!selectedTime) {
      setErrorMessage("Selecciona un horario antes de confirmar.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const invitationRef = doc(collection(db, "interviewInvitations"));
      const invitationId = invitationRef.id;
      const meetingDateLabel = `${selectedMonth} ${selectedDate}`;
      const meetingStatus = "Pendiente de aprobación";

      // const uploadedDocuments = await Promise.all(
      //   documents.map(async (docItem) => {
      //     const storagePath = `interview-invitations/${invitationId}/${docItem.file.name}`;
      //     const fileRef = ref(storage, storagePath);
      //     await uploadBytes(fileRef, docItem.file);
      //     const downloadUrl = await getDownloadURL(fileRef);
      //     return {
      //       name: docItem.file.name,
      //       size: docItem.file.size,
      //       contentType: docItem.file.type,
      //       storagePath,
      //       downloadUrl,
      //     };
      //   }),
      // );
      const uploadedDocuments: {
        name: string;
        size: number;
        contentType: string;
        storagePath: string;
        downloadUrl: string;
      }[] = [];

      await setDoc(invitationRef, {
        employeeId: candidateId,
        candidateName,
        candidateRole,
        candidateImage,
        meetingDate: meetingDateLabel,
        meetingTime: selectedTime,
        meetingLink: null,
        meetingStatus,
        timezone: "EST (NY)",
        documents: uploadedDocuments,
        createdAt: serverTimestamp(),
      });

      const emailSubject = `Interview invitation for ${candidateName}`;
      const emailText = `Nueva invitación de entrevista.\n\nCandidato: ${candidateName}\nID empleado: ${candidateId}\nRol: ${candidateRole}\nFecha: ${meetingDateLabel}\nHora: ${selectedTime}\nLink de reunión: ${meetingStatus}\n`;
      const emailHtml = `
        <p><strong>Nueva invitación de entrevista</strong></p>
        <p><strong>Candidato:</strong> ${candidateName}</p>
        <p><strong>ID empleado:</strong> ${candidateId}</p>
        <p><strong>Rol:</strong> ${candidateRole}</p>
        <p><strong>Fecha:</strong> ${meetingDateLabel}</p>
        <p><strong>Hora:</strong> ${selectedTime}</p>
        <p><strong>Link de reunión:</strong> ${meetingStatus}</p>
      `;

      await addDoc(collection(db, "mail"), {
        to: "jhuimaru@nttdata.com",
        message: {
          subject: emailSubject,
          text: emailText,
          html: emailHtml,
        },
        meeting: {
          invitationId,
          employeeId: candidateId,
          candidateName,
          candidateRole,
          meetingDate: meetingDateLabel,
          meetingTime: selectedTime,
          meetingLink: null,
          meetingStatus,
        },
        createdAt: serverTimestamp(),
      });

      setDocuments([]);
      setSuccessPayload({
        meetingDate: meetingDateLabel,
        meetingTime: selectedTime,
        meetingLink: meetingStatus,
      });
      setIsSuccessOpen(true);
      onClose();
    } catch (error) {
      console.error("Failed to send invitation:", error);
      setErrorMessage(
        "No se pudo enviar la invitación. Revisa la configuración de Firebase.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const daysInMonth = [
    { day: 28, prev: true },
    { day: 29, prev: true },
    { day: 30, prev: true },
    { day: 31, prev: true },
    { day: 1, prev: false },
    { day: 2, prev: false },
    { day: 3, prev: false },
    { day: 4, prev: false },
    { day: 5, prev: false },
    { day: 6, prev: false },
    { day: 7, prev: false },
    { day: 8, prev: false },
    { day: 9, prev: false },
    { day: 10, prev: false },
  ];

  const timeSlots = [
    { time: "09:00 AM — 09:45 AM", type: "Standard", aiOptimized: false },
    {
      time: "11:15 AM — 12:00 PM",
      type: "Peak Energy Match",
      aiOptimized: true,
    },
    { time: "02:30 PM — 03:15 PM", type: "Standard", aiOptimized: false },
    { time: "04:00 PM — 04:45 PM", type: "Optimal Overlap", aiOptimized: true },
  ];

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} showCloseButton={false}>
      {/* Header */}
      <div className="px-8 py-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900">
        <div className="flex items-center gap-4">
          <div className="p-2.5 bg-blue-50 dark:bg-blue-900/40 rounded-xl">
            <span className="material-symbols-outlined text-[var(--ntt-blue)]">
              calendar_add_on
            </span>
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Schedule Interview with {candidateName}
            </h2>
            <p className="text-xs font-medium text-slate-500">
              Technical Validation Round • {candidateRole}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors"
        >
          <span className="material-symbols-outlined text-slate-400 text-xl">
            close
          </span>
        </button>
      </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <div className="w-[400px] border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-8 overflow-y-auto">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-6">
                <img
                  alt={candidateName}
                  className="w-14 h-14 rounded-xl object-cover border border-white shadow-sm"
                  src={candidateImage}
                />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white leading-tight">
                    {candidateName}
                  </h4>
                  <p className="text-[11px] font-bold text-[var(--ntt-blue)] uppercase tracking-wider">
                    NTT DATA Candidate
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-lg">
                    videocam
                  </span>
                  <span className="text-xs font-semibold">45 min</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-lg">
                    public
                  </span>
                  <span className="text-xs font-semibold">EST (NY)</span>
                </div>
              </div>
            </div>



            {/* Interview Documents */}
            <div>
              <h5 className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 mb-4">
                Interview Documents
              </h5>
              <div className="space-y-2 mb-4">
                {documents.length === 0 ? (
                  <p className="text-[11px] text-slate-400">
                    No documents uploaded yet.
                  </p>
                ) : (
                  documents.map((docItem) => (
                    <div
                      key={docItem.id}
                      className="flex items-center justify-between p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                    >
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-slate-400">
                          description
                        </span>
                        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                          {docItem.file.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveDocument(docItem.id)}
                        className="text-slate-400 hover:text-red-500"
                      >
                        <span className="material-symbols-outlined text-sm">
                          delete
                        </span>
                      </button>
                    </div>
                  ))
                )}
              </div>
              <input
                id="interview-documents-input"
                type="file"
                multiple
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleFileChange}
              />
              <label
                htmlFor="interview-documents-input"
                onDrop={handleDrop}
                onDragOver={(event) => event.preventDefault()}
                className="border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-[var(--ntt-blue)] hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-all rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer text-center"
              >
                <span className="material-symbols-outlined text-slate-400 mb-1">
                  upload_file
                </span>
                <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  Drag files or{" "}
                  <span className="text-[var(--ntt-blue)]">browse</span>
                </p>
                <p className="text-[9px] text-slate-400 mt-1">
                  PDF, DOCX up to 10MB
                </p>
              </label>
            </div>
          </div>

          {/* Calendar Area */}
          <div className="flex-1 p-8 bg-white dark:bg-slate-900 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {selectedMonth}
                </h3>
                <div className="flex gap-1">
                  <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-slate-700">
                    <span className="material-symbols-outlined text-sm">
                      chevron_left
                    </span>
                  </button>
                  <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-slate-700">
                    <span className="material-symbols-outlined text-sm">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 mb-10">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                <div
                  key={day}
                  className="text-center text-[10px] font-bold text-slate-400 uppercase mb-3"
                >
                  {day}
                </div>
              ))}
              {daysInMonth.map((dayInfo, idx) => (
                <button
                  key={idx}
                  onClick={() =>
                    !dayInfo.prev && setSelectedDate(dayInfo.day)
                  }
                  disabled={dayInfo.prev}
                  className={`h-12 flex items-center justify-center text-sm font-bold rounded-xl transition-all ${
                    dayInfo.prev
                      ? "text-slate-300 dark:text-slate-700 cursor-not-allowed"
                      : selectedDate === dayInfo.day
                        ? "bg-[var(--ntt-blue)] text-white shadow-lg shadow-blue-500/30"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent"
                  }`}
                >
                  {dayInfo.day}
                </button>
              ))}
            </div>

            {/* Time Slots */}
            <div className="space-y-4">
              <h5 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Available Time Slots (Wed, Aug {selectedDate})
              </h5>
              <div className="grid grid-cols-2 gap-4">
                {timeSlots.map((slot, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedTime(slot.time)}
                    className={`relative p-5 rounded-2xl flex flex-col items-start gap-1 transition-all ${
                      selectedTime === slot.time
                        ? "bg-[var(--ntt-blue)] text-white shadow-lg shadow-blue-500/30"
                        : "border border-slate-200 dark:border-slate-800 hover:border-[var(--ntt-blue)] bg-white dark:bg-slate-900"
                    }`}
                  >
                    <span className="text-sm font-bold">
                      {slot.time}
                    </span>
                    <span className={`text-[10px] uppercase font-black ${selectedTime === slot.time ? 'text-white/90' : 'text-slate-400'}`}>
                      {slot.type}
                    </span>
                  </button>
                ))}
              </div>
            </div>


          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-end">
          <div className="flex gap-4">
            <div className="flex flex-col items-end gap-2">
              {errorMessage ? (
                <p className="text-xs text-red-500">{errorMessage}</p>
              ) : null}
              <button
                type="button"
                onClick={handleConfirm}
                disabled={isSubmitting || !selectedTime}
                className={`px-8 py-4 rounded-2xl font-bold text-sm shadow-[0_10px_30px_rgba(0,96,223,0.3)] transition-all flex items-center gap-3 ${
                  isSubmitting || !selectedTime
                    ? "bg-slate-300 text-slate-600 cursor-not-allowed"
                    : "bg-[var(--ntt-blue)] text-white hover:bg-[#0050BC] hover:-translate-y-0.5 active:translate-y-0"
                }`}
              >
                {isSubmitting ? "Sending..." : "Confirm & Send Invitation"}
                <span className="material-symbols-outlined text-lg">send</span>
              </button>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
        showCloseButton={false}
      >
        <div className="px-8 py-10 bg-white dark:bg-slate-900 text-center">
          <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center">
            <span className="material-symbols-outlined text-emerald-600">
              check_circle
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            ¡Solicitud enviada con éxito!
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            La invitación para {candidateName} se envió correctamente.
          </p>
          {successPayload ? (
            <div className="mt-4 text-xs text-slate-500 dark:text-slate-400 space-y-1">
              <p>Fecha: {successPayload.meetingDate}</p>
              <p>Hora: {successPayload.meetingTime}</p>
              <p>Link: {successPayload.meetingLink}</p>
            </div>
          ) : null}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setIsSuccessOpen(false)}
              className="px-6 py-3 bg-[var(--ntt-blue)] text-white rounded-xl font-semibold text-sm hover:bg-[#0050BC] transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
