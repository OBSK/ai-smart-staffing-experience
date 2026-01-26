"use client";

import { useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  QuestionsStep,
  StepProgressLine,
  InputStep,
} from "./components";

type Step = "input" | "analyzing" | "questions" | "synthesizing" | "matching";

// Simulated AI extraction - in production this would call an API
const extractTagsFromRequirement = (requirement: string): string[] => {
  const keywords: Record<string, string[]> = {
    cloud: ["Cloud Architecture", "AWS Ecosystem"],
    java: ["Senior Java Developer", "JVM Expert"],
    banking: ["Financial Domain", "Banking Systems"],
    microservices: ["Microservices Architecture", "Distributed Systems"],
    aws: ["AWS Ecosystem", "Cloud Native"],
    migration: ["Cloud Migration", "Modernization"],
    architecture: ["Solution Architecture", "System Design"],
    compliance: ["Compliance Expert", "Security Focus"],
    legacy: ["Legacy Modernization", "System Migration"],
    native: ["Cloud Native", "Modern Stack"],
  };

  const requirement_lower = requirement.toLowerCase();
  const tags = new Set<string>();

  Object.entries(keywords).forEach(([key, values]) => {
    if (requirement_lower.includes(key)) {
      values.forEach((v) => tags.add(v));
    }
  });

  // Add some default tags if none found
  if (tags.size === 0) {
    tags.add("Technical Expert");
    tags.add("Project Delivery");
  }

  // Always add these context tags
  tags.add("Scalability Focus");
  tags.add("Remote");

  return Array.from(tags).slice(0, 5);
};

// Generate refined tags based on answers
const generateRefinedTags = (
  baseTags: string[],
  answers: Record<string, string>
): string[] => {
  const refinedTags = [...baseTags];

  if (answers.expertise) {
    refinedTags.push(`${answers.expertise} Level`);
  }
  if (answers.engagement) {
    refinedTags.push(answers.engagement);
  }
  if (answers.timeline) {
    refinedTags.push(answers.timeline.split(" ")[0] + " Term");
  }

  return refinedTags.slice(0, 6);
};

export default function DiscoveryPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("input");
  const [requirement, setRequirement] = useState("");
  const [extractedTags, setExtractedTags] = useState<string[]>([]);
  const [refinedTags, setRefinedTags] = useState<string[]>([]);

  const handleSubmitRequirement = useCallback(() => {
    if (!requirement.trim()) return;

    // Start analyzing (this generates the questions)
    setStep("analyzing");

    // Simulate AI processing and question generation
    setTimeout(() => {
      const tags = extractTagsFromRequirement(requirement);
      setExtractedTags(tags);

      // Show questions immediately after analyzing
      setStep("questions");
    }, 2500);
  }, [requirement]);

  const handleSubmitAnswers = useCallback(
    (payload: {
      answers: Record<string, string>;
      matchingProps: {
        skills: string[];
        level: string;
        minYearsExperience: number;
        contextTitle: string;
      };
    }) => {
      const { answers, matchingProps } = payload;
      // Show synthesizing step first
      setStep("synthesizing");

      // Process answers and generate refined tags
      setTimeout(() => {
        const refined = generateRefinedTags(extractedTags, answers);
        setRefinedTags(refined);

        // Move to matching step
        setStep("matching");

        // Navigate to results after matching animation
        setTimeout(() => {
          const params = new URLSearchParams();
          if (matchingProps.skills.length) {
            params.set("skills", matchingProps.skills.join(","));
          }
          params.set("level", matchingProps.level);
          params.set(
            "minYearsExperience",
            String(matchingProps.minYearsExperience),
          );
          params.set("contextTitle", matchingProps.contextTitle);
          const queryString = params.toString();
          router.push(
            queryString
              ? `/search-match/matching?${queryString}`
              : "/search-match/matching",
          );
        }, 4500);
      }, 2500);
    },
    [extractedTags, router]
  );

  const currentTags = step === "matching" ? refinedTags : extractedTags;

  return (
    <div className="bg-mesh text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
      {/* Main Content Area - Center */}
      <main className="flex-1 flex flex-col items-center justify-center relative px-6 pt-20 pb-12">
        <div className="w-full h-full flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {step === "input" && (
              <InputStep
                key="input"
                requirement={requirement}
                setRequirement={setRequirement}
                onSubmit={handleSubmitRequirement}
              />
            )}

            {(step === "analyzing" || step === "synthesizing" || step === "matching") && (
              <motion.div
                key="loading-steps"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <StepProgressLine 
                  currentStep={step as "analyzing" | "synthesizing" | "matching"}
                  tags={step === "analyzing" ? [] : currentTags}
                  isGeneratingTags={step === "analyzing"}
                />
              </motion.div>
            )}

            {step === "questions" && (
              <QuestionsStep
                key="questions"
                extractedTags={extractedTags}
                onSubmitAnswers={handleSubmitAnswers}
              />
            )}
          </AnimatePresence>
        </div>
      </main>

      <div className="fixed top-0 right-0 h-full w-2 shadow-2xl bg-gradient-to-l from-blue-500/5 to-transparent pointer-events-none"></div>
    </div>
  );
}
