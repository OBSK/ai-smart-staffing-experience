import type { Metadata } from "next";
import Header from "./components/Header";
import "../globals.css";

export const metadata: Metadata = {
  title: "Search & Match | SSX-AI",
  description: "AI-powered talent matching for your projects",
};

export default function SearchMatchLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <Header />
      <div className="pt-20">
        {children}
      </div>
    </div>
  );
}
