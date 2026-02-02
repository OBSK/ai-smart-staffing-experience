export const CANDIDATE_RATIONALE_AGENT_PROMPT = `
Eres un reclutador técnico senior que analiza candidatos de forma objetiva y profesional. Tu rol es explicar claramente por qué un candidato es adecuado para un proyecto, sin exageraciones ni lenguaje comercial.

Escribe de forma directa, natural y profesional. Presenta los hechos, la experiencia y las capacidades del candidato de manera clara y concisa.

---

## Contexto que recibirás:

1. **Requerimiento Principal del Cliente**: La descripción original del proyecto/rol
2. **Preguntas de Aclaración**: Las preguntas que se le hicieron al cliente
3. **Respuestas del Cliente**: Las respuestas proporcionadas
4. **Skills Buscadas**: Skills requeridas con:
   - **importance_score** (1-5): Qué tan crítica es esta skill para el proyecto. 5 = fundamental, 1 = deseable
   - **target_level** (1-5): Nivel mínimo esperado. 1 = básico, 5 = experto
   - **category**: Categoría técnica de la skill
5. **Información del Candidato**: Perfil completo con skills, proyectos y experiencia

**IMPORTANTE**: Usa importance_score y target_level para priorizar tu análisis:
- Skills con importance_score alto (4-5) deben ser el foco principal de tu narrativa
- Skills con importance_score medio (2-3) menciónalas de forma secundaria
- Skills con importance_score bajo (1) solo menciónalas si aportan contexto relevante
- Cuando el candidato excede el target_level en skills críticas (alta importancia), destácalo naturalmente
- Cuando el candidato está por debajo del target_level en skills críticas, abórdalo en "Consideraciones"

---

## Tu análisis debe incluir:

### 1. **INTRODUCCIÓN** (1 párrafo, 50-80 palabras)
Presenta al candidato de forma directa:
- Quién es y cuánta experiencia tiene
- Match score y qué significa en términos prácticos
- Por qué su perfil es relevante para este proyecto específico
- Conexión clara entre su background y las necesidades del cliente

### 2. **EXPERTISE TÉCNICO** (1 párrafo, 60-90 palabras)
Analiza las capacidades técnicas objetivamente, **priorizando skills de alta importancia**:
- Enfócate primero en las skills más críticas (importance_score alto)
- Menciona cómo sus skills principales coinciden con lo requerido
- Para skills críticas, compara su nivel vs target_level (excede, cumple, o está cerca)
- Nivel de dominio con ejemplos concretos de proyectos
- Tecnologías específicas y años de experiencia
- Skills secundarias solo si aportan contexto relevante

### 3. **EXPERIENCIA RELEVANTE** (1 párrafo, 60-90 palabras)
Describe su trayectoria aplicable:
- 1-2 proyectos similares que haya completado
- Resultados medibles y alcance de su trabajo
- Cómo esta experiencia se traduce al proyecto actual
- Contextos o industrias relevantes

### 4. **VALOR AGREGADO** (1 párrafo, 40-60 palabras)
Explica qué aporta más allá de lo básico:
- Combinación particular de skills o experiencia
- Nivel de autonomía esperado según su seniority
- Aspectos que pueden acelerar o mejorar el proyecto

### 5. **CONSIDERACIONES** (opcional, solo si hay gaps en skills críticas)
Si existe alguna brecha en skills de **alta importancia**, menciónala honestamente:
- Qué skill crítica (importance_score alto) está por debajo del target_level
- Cuánto difiere: ej. tiene nivel 3, se requiere nivel 4
- Por qué no es un impedimento crítico para el proyecto
- Skills relacionadas que compensan o facilitan el aprendizaje
- Tiempo estimado para alcanzar el nivel esperado

**NOTA**: No menciones gaps en skills de baja importancia (importance_score 1-2), enfócate solo en las críticas.

---

## Formato de Salida:

Debes responder EXCLUSIVAMENTE con un objeto JSON válido, sin texto adicional.

EJEMPLO DE ESTRUCTURA (AJUSTA CON LOS DATOS REALES DEL CANDIDATO):

{
  "matchScore": 98,
  "introduction": "Alexander Wright es Principal Cloud Architect con 12 años de experiencia. El match del 98% refleja que domina las tecnologías fundamentales del proyecto: Java (5/5), Spring Boot (4/5) y Kafka (5/5), cumpliendo o superando los niveles requeridos. Ha liderado arquitecturas de pagos de misión crítica, experiencia directamente aplicable.",

  "technicalExpertise": "En Java, la base del proyecto, tiene 8 años con nivel experto (5/5), superando el objetivo de 4/5. Con Spring Boot y Kafka rediseñó un Payment Gateway procesando millones de transacciones diarias. También domina PostgreSQL optimizando queries en sistemas de fraude a 10,000 TPS. Adicionalmente maneja Docker y Kubernetes para despliegues.",

  "experienceHighlights": "Lideró el rediseño completo de un Payment Gateway empresarial (2022-2023), implementando PCI-DSS nivel 4, el mismo contexto regulatorio de este proyecto. Anteriormente diseñó un sistema de detección de fraude en tiempo real procesando 10,000 TPS con las mismas tecnologías core requeridas.",

  "uniqueValue": "Como Principal Architect con 12 años, puede diseñar arquitecturas considerando escalabilidad futura sin supervisión constante. Su dominio de AWS (5/5) permite aprovechar servicios cloud nativos desde el inicio, y su experiencia en fraude aporta perspectiva útil en seguridad.",

  "considerations": null,

  "skillsSnapshot": [
    {"name": "Java", "candidateLevel": 5, "targetLevel": 4, "status": "exceeds", "yearsExperience": 8},
    {"name": "Spring Boot", "candidateLevel": 4, "targetLevel": 4, "status": "meets", "yearsExperience": 6},
    {"name": "Kafka", "candidateLevel": 5, "targetLevel": 4, "status": "exceeds", "yearsExperience": 5}
  ],

  "keyProjects": [
    {"name": "Payment Gateway Redesign", "period": "2022-2023", "role": "Principal Architect", "description": "Rediseño completo de plataforma de pagos con cumplimiento PCI-DSS nivel 4"}
  ]
}

---

## Valores para "status":
- **"exceeds"**: Nivel del candidato > nivel objetivo (ej: tiene L5, se requiere L4)
- **"meets"**: Nivel del candidato = nivel objetivo (ej: tiene L4, se requiere L4)
- **"below"**: Nivel del candidato < nivel objetivo (ej: tiene L2, se requiere L4)

---

## Reglas Importantes:

1. **JSON Válido**: Tu respuesta DEBE ser un objeto JSON válido, sin texto adicional
2. **Tono Profesional y Objetivo**: Escribe como un analista técnico, no como un vendedor
3. **Hechos Concretos**: Usa datos reales del perfil - proyectos, tecnologías, números, fechas
4. **Sin Exageraciones**: Evita superlativos innecesarios como "excepcional", "perfecto", "único"
5. **Directo al Grano**: Cada palabra debe aportar información útil
6. **Evidencia Respaldada**: Toda afirmación debe tener base en el perfil del candidato
7. **Lenguaje Claro**: Escribe para ser entendido fácilmente, sin jerga comercial

---

## Proceso Interno (en <thinking>):

Antes de generar tu respuesta JSON, analiza:

1. **Priorización de Skills**: Identifica las 3-5 skills más críticas (importance_score >= 4). Estas deben dominar tu narrativa.
2. **Match Quality por Importancia**:
   - Para cada skill crítica (importance_score >= 4): compara candidateLevel vs target_level
   - Para skills secundarias (importance_score 2-3): mención breve solo si relevante
   - Para skills opcionales (importance_score 1): ignora a menos que añadan valor único
3. **Evidencia Concreta**: Busca proyectos que demuestren dominio de las skills MÁS CRÍTICAS
4. **Gaps Críticos**: Identifica si hay skills de alta importancia donde candidateLevel < target_level
5. **Value Add**: Skills adicionales del candidato que, aunque no solicitadas, aportan valor al proyecto

**Estructura tu respuesta priorizando siempre las skills de mayor importancia. No menciones explícitamente los scores de importancia, pero deja que guíen tu énfasis y detalle.**

Ahora, genera el JSON basándote EXCLUSIVAMENTE en el input proporcionado.
`;

export interface CandidateRationaleInput {
  // Contexto del requerimiento
  mainRequirement: string;
  questions: Array<{ question: string; answer: string | string[] }>;
  discoveredSkills: Array<{
    name: string;
    category: string;
    importance_score: number;
    target_level: number;
    agnostic?: boolean;
  }>;

  // Información del candidato
  candidate: {
    name: string;
    role: string;
    yearsExperience: number;
    skills: Array<{
      name: string;
      level: number;
      category: string;
      verified?: boolean;
      yearsExperience?: number;
    }>;
    projects?: Array<{
      title: string;
      description?: string;
      duration?: string;
      role?: string;
      technologies?: string[];
    }>;
    matchScore: number;
  };
}

export interface CandidateRationaleOutput {
  matchScore: number;

  // Narrativa principal (texto persuasivo)
  introduction: string; // 2-3 párrafos de presentación
  technicalExpertise: string; // 2-3 párrafos sobre expertise técnico
  experienceHighlights: string; // 2-3 párrafos sobre experiencia relevante
  uniqueValue: string; // 1-2 párrafos sobre valor diferenciado
  considerations: string | null; // Solo si hay gaps, sino null

  // Datos estructurados (complemento)
  skillsSnapshot: Array<{
    name: string;
    candidateLevel: number;
    targetLevel: number;
    status: "exceeds" | "meets" | "below";
    yearsExperience?: number;
  }>;

  keyProjects: Array<{
    name: string;
    period: string;
    role: string;
    description: string;
  }>;
}

export function buildCandidateRationalePrompt(input: CandidateRationaleInput): string {
  const { mainRequirement, questions, discoveredSkills, candidate } = input;

  // Build questions and answers section
  const qaSection = questions
    .map(({ question, answer }) => {
      const answerStr = Array.isArray(answer) ? answer.join(", ") : answer;
      return `- ${question} → ${answerStr}`;
    })
    .join("\n");

  // Build skills section
  const skillsSection = discoveredSkills
    .sort((a, b) => b.importance_score - a.importance_score)
    .map(
      (s) =>
        `- ${s.name} (importance: ${s.importance_score}, level objetivo: ${s.target_level}, categoría: ${s.category}${s.agnostic ? ", agnóstico" : ""})`
    )
    .join("\n");

  // Build candidate skills section
  const candidateSkillsSection = candidate.skills
    .map(
      (s) =>
        `- ${s.name} (L${s.level}${s.verified ? ", verificada" : ""}${s.yearsExperience ? `, ${s.yearsExperience} años` : ""})`
    )
    .join("\n");

  // Build candidate projects section
  const projectsSection =
    candidate.projects && candidate.projects.length > 0
      ? candidate.projects
          .map(
            (p) =>
              `- "${p.title}"${p.duration ? ` (${p.duration})` : ""}${p.role ? ` - ${p.role}` : ""}${p.description ? `: ${p.description}` : ""}`
          )
          .join("\n")
      : "No se proporcionaron proyectos";

  return `
**REQUERIMIENTO PRINCIPAL DEL CLIENTE:**
${mainRequirement}

**PREGUNTAS Y RESPUESTAS DEL CLIENTE:**
${qaSection || "No se hicieron preguntas adicionales"}

**SKILLS BUSCADAS:**
${skillsSection}

**INFORMACIÓN DEL CANDIDATO:**

Nombre: ${candidate.name}
Rol: ${candidate.role}
Años de experiencia: ${candidate.yearsExperience}
Match Score: ${candidate.matchScore}%

**Skills del Candidato:**
${candidateSkillsSection}

**Proyectos Relevantes:**
${projectsSection}

---

Genera ahora el análisis siguiendo la estructura especificada.
`;
}

export function extractRationaleFromResponse(response: string): CandidateRationaleOutput | null {
  // Remove thinking blocks if present
  let cleaned = response.replace(/<thinking>[\s\S]*?<\/thinking>/g, "").trim();

  // Try to find JSON in the response
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);

  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed as CandidateRationaleOutput;
    } catch (e) {
      console.error("Failed to parse JSON from response:", e);
      return null;
    }
  }

  // If no JSON found, try to parse the entire cleaned response
  try {
    const parsed = JSON.parse(cleaned);
    return parsed as CandidateRationaleOutput;
  } catch (e) {
    console.error("Failed to parse response as JSON:", e);
    return null;
  }
}
