import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Developer Profile | SSX-AI",
  description: "AI-Powered Developer Skill Management and Evidence Analysis",
};

export default function DeveloperLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
