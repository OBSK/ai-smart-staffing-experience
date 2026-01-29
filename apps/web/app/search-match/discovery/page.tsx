"use client";

import { useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  QuestionsStep,
  StepProgressLine,
  InputStep,
} from "./components";
import {
  SKILLS_AGENT_PROMPT,
  extractQuestionsFromResponse,
  extractSkillsFromResponse,
  cleanThinkingBlocks,
  type Question,
  type Skill,
} from "../../../lib/skillsAgent";

type Step = "input" | "analyzing" | "questions" | "synthesizing" | "matching";

const LLM_ENDPOINT = process.env.NEXT_PUBLIC_LLM_ENDPOINT || "http://localhost:3001/llm";

export default function DiscoveryPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("input");
  const [requirement, setRequirement] = useState("");
  const [conversation, setConversation] = useState<Array<{ role: string; content: string }>>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [finalSkills, setFinalSkills] = useState<Skill[]>([]);
  const [extractedTags, setExtractedTags] = useState<string[]>([]);

  const callLLM = async (messages: Array<{ role: string; content: string }>) => {
    const response = await fetch(LLM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
    });

    if (!response.ok) {
      throw new Error(`LLM API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.messages;
  };

  const handleSubmitRequirement = useCallback(async () => {
    if (!requirement.trim()) return;

    setStep("analyzing");

    try {
      // Initialize conversation with system prompt and user requirement
      const initialMessages = [
        { role: "system", content: SKILLS_AGENT_PROMPT },
        {
          role: "user",
          content: `Aquí están los requerimientos del proyecto:\n\n${requirement}`
        },
      ];

      const responseMessages = await callLLM(initialMessages);
      const assistantMessage = responseMessages[responseMessages.length - 1];
      const cleanedResponse = cleanThinkingBlocks(assistantMessage.content);

      // Check if response contains questions
      const detectedQuestions = extractQuestionsFromResponse(assistantMessage.content);

      if (detectedQuestions && detectedQuestions.length > 0) {
        // Store conversation with cleaned response
        setConversation([
          ...initialMessages,
          { role: "assistant", content: cleanedResponse },
        ]);
        setQuestions(detectedQuestions);

        // Extract some basic tags for UI (use all questions, deduplicated)
        const tags = Array.from(new Set(detectedQuestions.map(q => q.text.split('?')[0].substring(0, 30))));
        setExtractedTags(tags);

        setStep("questions");
      } else {
        // Check if response contains final skills
        const detectedSkills = extractSkillsFromResponse(assistantMessage.content);

        if (detectedSkills && detectedSkills.length > 0) {
          setFinalSkills(detectedSkills);
          const tags = Array.from(new Set(detectedSkills.map(s => {
            const isAgnostic = s.agnostic === true || s.agnostic === 'true';
            return isAgnostic ? s.category : s.name;
          })));
          setExtractedTags(tags);
          setStep("matching");

          // Navigate to matching page with generated skills
          setTimeout(() => {
            // Para skills agnostic, usar categoría; para otras, usar name
            const skillNames = detectedSkills.map(s => {
              const isAgnostic = s.agnostic === true || s.agnostic === 'true';
              return isAgnostic ? s.category : s.name;
            });
            const params = new URLSearchParams();
            params.set("skills", skillNames.join(","));
            params.set("level", "Senior"); // Podrías extraer esto del análisis de IA también
            params.set("minYearsExperience", "5");
            params.set("contextTitle", requirement.substring(0, 50));

            // Store skills with weight conversion in sessionStorage for matching page
            const skillsWithWeight = detectedSkills.map(s => {
              const isAgnostic = s.agnostic === true || s.agnostic === 'true';
              return {
                name: isAgnostic ? s.category : s.name,
                level: s.target_level,
                category: s.category,
                agnostic: isAgnostic,
                weight: s.importance_score * 20 // Convert 1-5 to 0-100
              };
            });
            sessionStorage.setItem("discoveredSkills", JSON.stringify(skillsWithWeight));

            router.push(`/search-match/matching?${params.toString()}`);
          }, 3000);
        } else {
          console.error("No questions or skills detected in response");
          setStep("input");
        }
      }
    } catch (error) {
      console.error("Error calling LLM:", error);
      setStep("input");
    }
  }, [requirement, router]);

  const handleSubmitAnswers = useCallback(
    async (payload: {
      answers: Record<string, string>;
      matchingProps: {
        skills: string[];
        level: string;
        minYearsExperience: number;
        contextTitle: string;
      };
    }) => {
      setStep("synthesizing");

      try {
        // Build CSV with answers
        const csvLines = ['question;answer'];
        Object.entries(payload.answers).forEach(([question, answer]) => {
          const q = question.replace(/;/g, ',');
          // Handle answer as string or array
          const answerStr = Array.isArray(answer) ? answer.join(', ') : String(answer);
          const a = answerStr.replace(/;/g, ',');
          csvLines.push(`${q};${a}`);
        });
        const answersCsv = csvLines.join('\n');

        // Continue conversation with answers
        const updatedConversation = [
          ...conversation,
          { role: "user", content: answersCsv },
        ];

        const responseMessages = await callLLM(updatedConversation);
        const assistantMessage = responseMessages[responseMessages.length - 1];
        const cleanedResponse = cleanThinkingBlocks(assistantMessage.content);

        // Check if AI is asking more questions
        const newQuestions = extractQuestionsFromResponse(assistantMessage.content);

        if (newQuestions && newQuestions.length > 0) {
          // AI asked more questions, go back to questions step
          setConversation([
            ...updatedConversation,
            { role: "assistant", content: cleanedResponse },
          ]);
          setQuestions(newQuestions);
          setStep("questions");
          return;
        }

        // Check if response contains final skills
        const detectedSkills = extractSkillsFromResponse(assistantMessage.content);

        if (detectedSkills && detectedSkills.length > 0) {
          setFinalSkills(detectedSkills);
          const tags = Array.from(new Set(detectedSkills.map(s => {
            const isAgnostic = s.agnostic === true || s.agnostic === 'true';
            return isAgnostic ? s.category : s.name;
          })));
          setExtractedTags(tags);
          setStep("matching");

          // Navigate to matching page with generated skills
          setTimeout(() => {
            // Para skills agnostic, usar categoría; para otras, usar name
            const skillNames = detectedSkills.map(s => {
              const isAgnostic = s.agnostic === true || s.agnostic === 'true';
              return isAgnostic ? s.category : s.name;
            });
            const params = new URLSearchParams();
            params.set("skills", skillNames.join(","));
            params.set("level", "Senior"); // Podrías extraer esto del análisis de IA también
            params.set("minYearsExperience", "5");
            params.set("contextTitle", requirement.substring(0, 50));

            // Store skills with weight conversion in sessionStorage for matching page
            const skillsWithWeight = detectedSkills.map(s => {
              const isAgnostic = s.agnostic === true || s.agnostic === 'true';
              return {
                name: isAgnostic ? s.category : s.name,
                level: s.target_level,
                category: s.category,
                agnostic: isAgnostic,
                weight: s.importance_score * 20 // Convert 1-5 to 0-100
              };
            });
            sessionStorage.setItem("discoveredSkills", JSON.stringify(skillsWithWeight));

            router.push(`/search-match/matching?${params.toString()}`);
          }, 3000);
        } else {
          console.error("No skills detected in final response");
          setStep("questions");
        }
      } catch (error) {
        console.error("Error processing answers:", error);
        setStep("questions");
      }
    },
    [conversation, router]
  );

  const currentTags = extractedTags;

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
                  tags={step === "matching" ? currentTags : []}
                  isGeneratingTags={step === "analyzing" || step === "synthesizing"}
                />
              </motion.div>
            )}

            {step === "questions" && (
              <QuestionsStep
                key="questions"
                questions={questions}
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
