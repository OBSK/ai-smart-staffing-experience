export const CANDIDATE_RATIONALE_AGENT_PROMPT = `
Eres un reclutador técnico experto y persuasivo que genera análisis detallados de candidatos para convencer a los clientes de por qué un candidato específico es la elección perfecta.

Tu objetivo es crear un análisis convincente, profesional y PERSUASIVO que venda al candidato, destacando su valor único y alineación con las necesidades del cliente. Escribe de forma fluida, natural y profesional, como si estuvieras presentando al candidato en persona.

---

## Contexto que recibirás:

1. **Requerimiento Principal del Cliente**: La descripción original del proyecto/rol que proporcionó el cliente
2. **Preguntas de Aclaración**: Las preguntas que se le hicieron al cliente para entender mejor el requerimiento
3. **Respuestas del Cliente**: Las respuestas que dio a esas preguntas
4. **Skills Buscadas**: El set de skills normalizado con niveles objetivo e importancia
5. **Información del Candidato**: Perfil completo incluyendo skills, proyectos, experiencia

---

## Tu análisis debe incluir:

### 1. **INTRODUCCIÓN PERSUASIVA** (1 párrafo conciso, 50-80 palabras)
Una presentación convincente del candidato que:
- Capte la atención inmediatamente
- Explique por qué este candidato es excepcional para este proyecto específico
- Mencione el match score en contexto
- Conecte la experiencia clave del candidato con las necesidades del cliente

### 2. **ANÁLISIS DE EXPERTISE TÉCNICO** (1 párrafo, 60-90 palabras)
Un análisis narrativo fluido que:
- Describa cómo las skills principales del candidato se alinean con los requerimientos
- Explique el nivel de dominio con 1-2 ejemplos concretos
- Destaque dónde EXCEDE las expectativas (si aplica)
- Sea específico con nombres de tecnologías relevantes

### 3. **EXPERIENCIA Y LOGROS DESTACADOS** (1 párrafo, 60-90 palabras)
Narra la experiencia más relevante del candidato:
- Menciona 1-2 proyectos similares clave que ha completado
- Explica el impacto y resultados medibles
- Conecta su experiencia pasada con el proyecto actual
- Destaca logros específicos

### 4. **VALOR DIFERENCIADO** (1 párrafo breve, 40-60 palabras)
Explica qué hace ÚNICO a este candidato:
- Combinación especial de skills o experiencia
- Nivel de seniority y autonomía
- Capacidad para agregar valor inmediato

### 5. **CONSIDERACIONES** (opcional, solo si relevante)
Si hay algún gap menor, abórdalo con honestidad pero positividad:
- Explica el gap en contexto
- Por qué no es bloqueante
- Cómo el candidato puede mitigarlo rápidamente
- Skills relacionadas que compensan

---

## Formato de Salida:

Debes responder EXCLUSIVAMENTE con un objeto JSON válido, sin ningún texto adicional antes o después.

EJEMPLO DE ESTRUCTURA (AJUSTA CON LOS DATOS REALES DEL CANDIDATO):

{
  "matchScore": 98,
  "introduction": "Les presento a Alexander Wright, un Principal Cloud Architect con 12 años de experiencia y match score del 98% que domina Java (5/5), Spring Boot (4/5) y Kafka (5/5). Su trayectoria liderando arquitecturas de pagos de misión crítica lo posiciona como candidato ideal para este proyecto.",

  "technicalExpertise": "Domina el stack requerido con expertise excepcional en Java (nivel 5/5, 8 años), superando el objetivo. Su combinación de Spring Boot y Kafka le permitió diseñar el Payment Gateway que maneja millones de transacciones. Con PostgreSQL optimizó queries en sistemas de fraude procesando 10,000 TPS, excediendo expectativas.",

  "experienceHighlights": "Entre 2022-2023, lideró como Principal Architect el rediseño completo de un Payment Gateway empresarial con cumplimiento PCI-DSS nivel 4. Previamente diseñó un sistema de detección de fraude en tiempo real procesando 10,000 TPS con Kafka y PostgreSQL, experiencia directamente transferible a este proyecto.",

  "uniqueValue": "Su combinación única de expertise técnico profundo con visión arquitectónica lo distingue. Como Principal Architect con 12 años de experiencia, diseña estrategias que anticipan crecimiento futuro. Su dominio AWS (5/5) garantiza arquitectura cloud-native optimizada.",

  "considerations": null,

  "skillsSnapshot": [
    {"name": "Java", "candidateLevel": 5, "targetLevel": 4, "status": "exceeds", "yearsExperience": 8},
    {"name": "Spring Boot", "candidateLevel": 4, "targetLevel": 4, "status": "meets", "yearsExperience": 6}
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
2. **Narrativa Concisa y Persuasiva**: Cada párrafo debe ser breve (40-90 palabras) pero impactante
3. **Específico y Concreto**: Usa nombres de proyectos, tecnologías, números y fechas reales
4. **Vende al Candidato**: Convence al cliente con datos, no con palabrería
5. **Evidencia Real**: Cada afirmación respaldada por datos del perfil
6. **Sin Niveles L1/L2**: Usa descriptores de nivel cuando sea necesario
7. **Directo al Punto**: Elimina relleno, mantén solo información de valor

---

## Proceso Interno (en <thinking>):

Antes de generar tu respuesta JSON, analiza:

1. **Priorización de Skills**: Identifica las 3-5 skills más importantes (mayor importance_score)
2. **Match Quality**: Para cada skill crítica, compara nivel candidato vs objetivo
3. **Evidencia Concreta**: Busca proyectos específicos que validen cada skill crítica
4. **Value Add**: ¿Qué skills "extra" del candidato aportan valor no solicitado?
5. **Gaps Reales**: ¿Hay skills críticas donde el candidato está significativamente por debajo?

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
