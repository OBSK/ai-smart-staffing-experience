"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SearchMatchIndexPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirigir automáticamente a la página de acceso
    router.push("/search-match/access");
  }, [router]);

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-slate-50 dark:bg-slate-900">
      <div className="text-center">
        <div className="w-16 h-16 bg-[var(--ntt-blue)] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 mx-auto mb-4 animate-pulse">
          <span className="material-symbols-outlined text-3xl">hub</span>
        </div>
        <p className="text-slate-600 dark:text-slate-400 font-medium">
          Redirecting to Search & Match...
        </p>
      </div>
    </div>
  );
}
