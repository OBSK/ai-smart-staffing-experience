"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProcessingPage() {
  const router = useRouter();

  useEffect(() => {
    // Simular procesamiento durante 3 segundos antes de redirigir
    const timer = setTimeout(() => {
      router.push("/feedback/complete");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full px-8 relative z-10">
      <div className="glass-panel w-full max-w-2xl rounded-[48px] p-20 shadow-2xl shadow-blue-500/5 border-white/40 dark:border-slate-800/40 relative overflow-hidden flex flex-col items-center">
        {/* AI Orb Animation */}
        <div className="ai-orb-container mb-12">
          <div className="ai-orb-ring"></div>
          <div className="ai-orb-ring-alt"></div>
          <div className="ai-orb-glow"></div>
          <div className="ai-orb-core"></div>
        </div>

        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Procesando Información...
          </h1>
          <p className="text-slate-400 dark:text-slate-500 text-sm font-medium tracking-wide uppercase">
            Nuestra IA está sintetizando tu evaluación
          </p>
        </div>

        {/* Processing Stages */}
        <div className="mt-12 flex items-center gap-8">
          <div className="flex items-center gap-2 opacity-40">
            <span className="material-symbols-outlined text-sm">database</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">
              Analizando Datos
            </span>
          </div>
          <div className="flex items-center gap-2 text-[var(--ntt-blue)]">
            <span className="material-symbols-outlined text-sm animate-spin">
              sync
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest">
              Generando Modelos
            </span>
          </div>
          <div className="flex items-center gap-2 opacity-40">
            <span className="material-symbols-outlined text-sm">verified</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">
              Finalizando Reporte
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-slate-100 dark:bg-slate-800/50">
          <div className="progress-indicator"></div>
        </div>
      </div>

      <p className="mt-12 text-slate-400 text-[11px] font-bold uppercase tracking-[0.3em] flex items-center gap-2">
        <span className="material-symbols-outlined text-sm">security</span>
        Procesamiento Encriptado y Privado
      </p>

      {/* Additional background effects for depth */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-white/10 dark:bg-blue-500/[0.02] rounded-full blur-[160px] pointer-events-none"></div>

      <style jsx>{`
        .ai-orb-container {
          position: relative;
          width: 240px;
          height: 240px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ai-orb-core {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, var(--ntt-blue), #ffffff);
          border-radius: 50%;
          position: relative;
          z-index: 10;
          box-shadow: 0 0 40px rgba(0, 96, 223, 0.4);
          animation: float-orb 4s ease-in-out infinite;
        }
        .ai-orb-glow {
          position: absolute;
          width: 160px;
          height: 160px;
          background: var(--ntt-blue);
          border-radius: 50%;
          opacity: 0.5;
          filter: blur(30px);
          animation: pulse-orb 6s ease-in-out infinite;
        }
        .ai-orb-ring {
          position: absolute;
          width: 200px;
          height: 200px;
          border: 1px solid rgba(0, 96, 223, 0.2);
          border-radius: 42%;
          animation: rotate-slow 12s linear infinite;
        }
        .ai-orb-ring-alt {
          position: absolute;
          width: 180px;
          height: 180px;
          border: 1px dashed rgba(0, 96, 223, 0.15);
          border-radius: 38%;
          animation: rotate-slow 8s linear reverse infinite;
        }
        .progress-indicator {
          height: 2px;
          background: var(--ntt-blue);
          position: absolute;
          bottom: 0;
          left: 0;
          animation: progress-move 3s ease-in-out infinite;
          border-radius: 2px;
          box-shadow: 0 0 10px var(--ntt-blue);
        }

        @keyframes pulse-orb {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.8;
            filter: blur(20px);
          }
          50% {
            transform: scale(1.15);
            opacity: 0.4;
            filter: blur(40px);
          }
        }
        @keyframes float-orb {
          0%,
          100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-10px) scale(1.05);
          }
        }
        @keyframes rotate-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes progress-move {
          0% {
            width: 0%;
            left: 0%;
          }
          50% {
            width: 30%;
            left: 35%;
          }
          100% {
            width: 0%;
            left: 100%;
          }
        }
      `}</style>
    </main>
  );
}
