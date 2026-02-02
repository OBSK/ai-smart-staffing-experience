"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function FeedbackIndexPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirigir automáticamente a la evaluación con usuario de ejemplo
    router.push("/feedback/evaluate/alexander-wright");
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-[var(--ntt-blue)] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 mx-auto mb-4 animate-pulse">
          <span className="material-symbols-outlined text-3xl">
            rate_review
          </span>
        </div>
        <p className="text-slate-600 dark:text-slate-400 font-medium">
          Redirigiendo a Feedback...
        </p>
      </div>
    </div>
  );
}
