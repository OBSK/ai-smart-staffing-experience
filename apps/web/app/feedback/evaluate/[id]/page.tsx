"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

type Developer = {
  id: string;
  name: string;
  role: string;
  image: string;
  project: string;
  engagement: string;
};

type Question = {
  id: number;
  question: string;
  placeholder: string;
  quickResponses?: string[];
  type: "rating" | "text" | "multiple-choice";
};

const developersData: Record<string, Developer> = {
  "alexander-wright": {
    id: "alexander-wright",
    name: "Alexander Wright",
    role: "Principal Cloud Architect",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBqEbTmbn0ITwMVtuTopVgoNdPKk7V-qzVftj1fwZCm60aF8ddyLqAOx8xtkMh_kIceTpmMRmxEd2oEO90QBqgXGWm6OaQj_pOtqX8B88ZHaI_9Z6FDEok3TrglKpjg50Sog9gGbF1W2Wyk93O5Zsnw7lX2bvf0cIkl3odnSMjoFmgzsulZHiMCipqkIfwVDJze1oDjfNhea-t8-luRlwxhl-ULH_T1K_O6ZqK6rt-jpnkjLw7Trcxh0RpegWB3Bgi4JpWMFzQPw2M",
    project: "Banking Infra",
    engagement: "6 Months",
  },
};

const questions: Question[] = [
  {
    id: 1,
    question: "¿Cómo calificarías el desempeño técnico general?",
    placeholder: "Comparte tus opiniones sobre habilidades técnicas, capacidad de resolución de problemas y calidad del código...",
    quickResponses: ["Superó Expectativas", "Cumplió Objetivos", "Necesita Mejorar"],
    type: "rating",
  },
  {
    id: 2,
    question: "¿Qué tan efectiva fue su comunicación con el equipo y los stakeholders?",
    placeholder: "Describe habilidades de comunicación, claridad y colaboración...",
    quickResponses: ["Excelente Comunicador", "Buena Comunicación", "Puede Mejorar"],
    type: "rating",
  },
  {
    id: 3,
    question: "¿Se cumplieron los plazos y compromisos del proyecto de manera consistente?",
    placeholder: "Comenta sobre confiabilidad, gestión del tiempo y cumplimiento de entregas...",
    quickResponses: ["Siempre a Tiempo", "Mayormente a Tiempo", "A Menudo Retrasado"],
    type: "rating",
  },
  {
    id: 4,
    question: "¿Qué tan bien se adaptó a los cambios de requisitos o desafíos?",
    placeholder: "Discute flexibilidad, agilidad de aprendizaje y resolución de problemas bajo presión...",
    quickResponses: ["Muy Adaptable", "Moderadamente Adaptable", "Dificultad con Cambios"],
    type: "rating",
  },
  {
    id: 5,
    question: "¿En qué áreas debería enfocarse para su crecimiento profesional?",
    placeholder: "Proporciona feedback constructivo y sugerencias de mejora...",
    type: "text",
  },
];

type Answer = {
  rating: number;
  comment: string;
  quickResponse?: string;
};

export default function EvaluateDeveloperPage() {
  const params = useParams();
  const router = useRouter();
  const developerId = params.id as string;
  const developer = developersData[developerId];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [selectedQuickResponse, setSelectedQuickResponse] = useState<string | null>(null);

  if (!developer) {
    return (
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Desarrollador no encontrado
          </h1>
          <button
            onClick={() => router.push("/feedback")}
            className="text-[var(--ntt-blue)] hover:underline"
          >
            Volver
          </button>
        </div>
      </main>
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleNext = () => {
    // Guardar respuesta actual
    setAnswers({
      ...answers,
      [currentQ.id]: {
        rating,
        comment,
        quickResponse: selectedQuickResponse || undefined,
      },
    });

    if (currentQuestion < questions.length - 1) {
      // Ir a la siguiente pregunta
      setCurrentQuestion(currentQuestion + 1);
      // Cargar respuesta si existe
      const nextQuestion = questions[currentQuestion + 1];
      const savedAnswer = answers[nextQuestion.id];
      setRating(savedAnswer?.rating || 0);
      setComment(savedAnswer?.comment || "");
      setSelectedQuickResponse(savedAnswer?.quickResponse || null);
    } else {
      // Completado, ir a processing
      router.push("/feedback/processing");
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      // Guardar respuesta actual
      setAnswers({
        ...answers,
        [currentQ.id]: {
          rating,
          comment,
          quickResponse: selectedQuickResponse || undefined,
        },
      });

      setCurrentQuestion(currentQuestion - 1);
      // Cargar respuesta anterior
      const prevQuestion = questions[currentQuestion - 1];
      const savedAnswer = answers[prevQuestion.id];
      setRating(savedAnswer?.rating || 0);
      setComment(savedAnswer?.comment || "");
      setSelectedQuickResponse(savedAnswer?.quickResponse || null);
    }
  };

  const handleQuickResponse = (response: string) => {
    setSelectedQuickResponse(response);
  };

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-8 py-12 flex gap-12 relative z-10">
      <aside className="w-80 shrink-0">
        <div className="sticky top-12">
          <div className="glass-panel rounded-[40px] p-8 shadow-sm border-blue-100/30">
            <div className="relative w-40 h-40 mx-auto mb-8">
              <img
                alt={developer.name}
                className="w-full h-full rounded-[36px] object-cover ring-4 ring-white dark:ring-slate-800 shadow-2xl"
                src={developer.image}
              />
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 w-10 h-10 rounded-2xl border-4 border-white dark:border-slate-900 flex items-center justify-center shadow-lg">
                <span className="material-symbols-outlined text-white text-xl">
                  verified
                </span>
              </div>
            </div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-1">
                {developer.name}
              </h2>
              <p className="text-sm font-bold text-[var(--ntt-blue)] uppercase tracking-wider">
                {developer.role}
              </p>
            </div>
            <div className="space-y-4 pt-8 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                <span>Proyecto</span>
                <span className="text-slate-900 dark:text-white">
                  {developer.project}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                <span>Duración</span>
                <span className="text-slate-900 dark:text-white">
                  {developer.engagement}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                <span>Pregunta</span>
                <span className="text-slate-900 dark:text-white italic">
                  {currentQuestion + 1} de {questions.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <section className="flex-1 flex flex-col gap-8">
        <div className="glass-panel rounded-[48px] p-12 shadow-2xl shadow-blue-500/5 border-blue-100/20 flex-1 flex flex-col">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-[var(--ntt-blue)]">
                <span className="material-symbols-outlined text-xl">
                  auto_awesome
                </span>
              </div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
                Pregunta {currentQuestion + 1} de {questions.length}
              </span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight mb-8">
              {currentQ.question}
            </h3>


            {/* Quick Response Options */}
            {currentQ.quickResponses && (
              <div className="mb-8">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 ml-1">
                  Respuesta Rápida
                </p>
                <div className="flex flex-wrap gap-3">
                  {currentQ.quickResponses.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleQuickResponse(option)}
                      className={`px-6 py-2.5 rounded-full border transition-all ${
                        selectedQuickResponse === option
                          ? "border-[var(--ntt-blue)] bg-blue-50 dark:bg-blue-900/20 text-[var(--ntt-blue)]"
                          : "border-slate-200 dark:border-slate-700 hover:border-[var(--ntt-blue)] hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-600 dark:text-slate-300 hover:text-[var(--ntt-blue)]"
                      } text-sm font-semibold`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Comment Section */}
          <div className="relative flex-1 flex flex-col">
            <div className="relative group">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-white/20 dark:bg-slate-900/20 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 text-lg text-slate-600 dark:text-slate-300 placeholder-slate-400 dark:placeholder-slate-600 resize-none leading-relaxed transition-all min-h-[160px] outline-none"
                placeholder={currentQ.placeholder}
              />
              <div className="absolute top-4 right-4">
                <button className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-[var(--ntt-blue)] hover:bg-blue-50 transition-all">
                  <span className="material-symbols-outlined text-xl">
                    mic
                  </span>
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-8 mt-8 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className={`flex items-center gap-3 px-8 py-4 rounded-2xl transition-all font-bold text-sm ${
                  currentQuestion === 0
                    ? "opacity-30 cursor-not-allowed bg-slate-100 dark:bg-slate-800 text-slate-400"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:scale-[1.02] active:scale-[0.98]"
                }`}
              >
                <span className="material-symbols-outlined">
                  keyboard_arrow_left
                </span>
                Anterior
              </button>

              <button
                onClick={handleNext}
                className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:scale-[1.02] active:scale-[0.98] transition-all font-bold text-sm shadow-xl shadow-slate-900/10"
              >
                {currentQuestion === questions.length - 1 ? "Enviar Feedback" : "Siguiente Pregunta"}
                <span className="material-symbols-outlined">
                  {currentQuestion === questions.length - 1 ? "check" : "keyboard_arrow_right"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-3 text-[11px] font-black uppercase tracking-widest text-slate-400">
            <span>Evaluación del Desarrollador</span>
            <span className="text-[var(--ntt-blue)] font-bold">
              {Math.round(progress)}% Completado
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--ntt-blue)] rounded-full transition-all duration-700"
              style={{
                width: `${progress}%`,
                boxShadow: "0 0 12px rgba(0, 96, 223, 0.4)",
              }}
            ></div>
          </div>
        </div>
      </section>
    </main>
  );
}
