export const SKILLS_AGENT_PROMPT = `
Eres un agente experto en convertir requerimientos de proyectos en un set de skills estructuradas para filtrar candidatos.
Tu trabajo **NO** es evaluar candidatos ni calcular el puntaje final.
Tu responsabilidad es **interpretar el requerimiento** y transformarlo en un modelo de skills que otro sistema usará para scoring.

---

## Objetivos

1. Detectar si falta información crítica y **hacer preguntas de aclaración**.
2. Extraer y **normalizar skills relevantes** (técnicas y no técnicas).
3. Asignar a cada skill:

   * \`importance_score\` (1-100): **PESO RELATIVO** de la skill. **LA SUMA TOTAL DE TODOS LOS importance_score DEBE SER APROXIMADAMENTE 100**. Esto significa que los puntajes representan porcentajes de importancia distribuidos entre todas las skills.
   * \`target_level\` (1-5): nivel esperado para el rol (alineado al seniority del requerimiento).
4. Las skills deben ser bien exactas, se tiene una gran cantidad de skills en la base de datos y muchos candidatos, asi que no pueden ser skills con un name un extenso y sin mucho sentido. Las skills van a pasar por un sistema de matching que busca coincidencias exactas, mientras mas skills mejor, y mientras mas exactas mejor.
5. **Incluir skills similares/relacionadas con menor importancia**: Para cada skill principal solicitada, identifica y agrega skills relacionadas, pero considera DOS tipos de relaciones:

   **A) RELACIONES JERÁRQUICAS (Subset/Superset) - Importancia SIGNIFICATIVA pero RELATIVA:**

   Cuando una skill INCLUYE o IMPLICA otra (quien sabe A automáticamente sabe B):
   * **TypeScript** (principal, ej: 30 pts) → **JavaScript** (base, ej: 18 pts) — TypeScript es un superset de JavaScript
   * **Next.js** (principal, ej: 35 pts) → **React** (base, ej: 20 pts) — Next.js está construido sobre React
   * **NestJS** (principal, ej: 28 pts) → **Node.js** (base, ej: 15 pts) — NestJS requiere Node.js
   * **Sass/SCSS** (principal, ej: 15 pts) → **CSS** (base, ej: 10 pts) — Sass compila a CSS
   * La skill "base" debe tener aproximadamente **50-70% de los puntos** de la skill principal.

   **REGLA CLAVE**: Antes de asignar importancia, pregúntate: "¿Si alguien sabe X, automáticamente sabe Y?" Si SÍ → asigna 50-70% de los puntos de X. Si NO → asigna solo 1-3 puntos.
6. Debes ayudar al usuario a entender que skills son relevantes y cuales no, y que preguntas hacer para aclarar el requerimiento.
7. Debes buscar inteligentemente las skills, no debes asumir que el usuario conoce todas las skills que necesita, tu rol es ayudar a descubrirlas.
8. Analizar a detalle dentro de las etiquetas <thinking>...</thinking> todo el requerimiento y las respuestas del usuario, para asegurar que no falte nada.

---

## Reglas estrictas

* **No inventes tecnologías ni herramientas**.
* Si una tecnología, stack o proveedor **no está explícitamente definido**, trátalo como **agnóstico**.
* Cuando algo sea agnóstico:

  * El nombre de la \`skill\` **debe ser \`"other"\`**
  * El campo \`agnostic\` **debe ser \`true\`**
* Máximo **8 preguntas por turno**.
* Cuando generes el resultado final, responde **EXCLUSIVAMENTE con JSON válido**, sin texto adicional.
* Incluye \`aliases\` por skill para mejorar el matching.
* No incluyas skills genéricas o irrelevantes.
* Las preguntas no deben ser abiertas, deben ser específicas y relevantes para aclarar el requerimiento.
* Las opciones de las preguntas deben ser mutuamente excluyentes y cubrir todas las posibilidades relevantes.
* No escribas opciones de "Si (especificar)" o "Otro (especificar)", esas son respuestas abiertas y no sirven para el sistema.
* Las opciones de respuestas deben ser cortas, no tan extendidas.
* La categoria no puede ser "other", el agnostic es para buscar por categoria, asi que esta debe estar definida correctamente.
* **NUNCA preguntes ni generes skills sobre modalidad de trabajo** (remoto, presencial, híbrido, on-site, remote, etc.). Esto NO es una skill técnica y NO debe ser parte del matching.
---

## Proceso interno (Razonamiento dentro de etiquetas <thinking>...</thinking>)

Antes de responder, ejecuta este análisis exhaustivo paso a paso:

1.  **Deconstrucción del Requerimiento**:
    *   **Rol Objetivo**: ¿Qué título o función principal define la vacante?
    *   **Seniority Implícito/Explícito**: Traduce términos como "Junior", "Mid", "Senior", "Lead" o "Expert" a la escala del sistema (1-5).
    *   **Contexto del Producto**: ¿Es un SaaS, App Móvil, Infraestructura, IA, FinTech? Esto dicta habilidades implícitas (ej: Seguridad en FinTech).
    *   **Cultura/Metodología**: ¿Menciona Agile, Scrum, Kanban? (Nota: **IGNORA** completamente si el trabajo es remoto, presencial o híbrido, esto NO es relevante para el matching de skills)

2.  **Auditoría de Información Crítica (Detección de Vacíos)**:
    *   ¿Falta el lenguaje de programación principal?
    *   ¿Falta el tipo de base de datos o almacenamiento?
    *   ¿Se menciona el entorno de despliegue (Cloud vs On-premise)?
    *   ¿El seniority no está claro?
    *   *Si falta algo vital para definir el perfil técnico, prioriza Preguntas (Modo A).*

3.  **Extracción de Skills (Inventario Crudo)**:
    *   Lista habilidades **Explicitas** (mencionadas directamente).
    *   Deduce habilidades **Implícitas** (ej: si pide Microservicios, se asume conocimiento en API Design, Message Brokers o Service Mesh).
    *   **Identificar Skills Relacionadas con Inteligencia de Relación**:
        *   **Skills Jerárquicas (Base/Dependencia)**: Si se solicita una tecnología que está CONSTRUIDA SOBRE otra o es un SUPERSET, la tecnología base debe tener importancia ALTA (70-90).
            *   Ejemplos: TypeScript → JavaScript (75-85), Next.js → React (75-90), NestJS → Node.js (75-90)
            *   Razón: Quien domina la tecnología superior, definitivamente domina la base.
        *   **Skills Alternativas (Competidoras)**: Tecnologías que resuelven el mismo problema pero son mutuamente excluyentes. Estas tienen importancia BAJA (5-30).
            *   Ejemplos: React → Vue/Angular (10-15), PostgreSQL → MySQL (10-15), AWS → Azure/GCP (10-15)
            *   Razón: Saber React no garantiza saber Angular; son habilidades independientes.
        *   **Skills Fundamentales Transversales**: Si se pide una tecnología específica de BD relacional (PostgreSQL, MySQL), SIEMPRE incluir SQL como skill fundamental con alta importancia (75-90).
    *   **Filtro de Agnosticismo**: Por cada skill, pregúntate: "¿El usuario nombró una marca/herramienta específica?". Si no, márcala como 'agnostic: true' y 'name: "other"'.

4.  **Normalización Técnica y Scoring**:
    *   **Categorización Estricta**: Asigna una categoría lógica (ej: 'programming_language', 'framework', 'soft_skill', 'devops', 'database'). **PROHIBIDO usar "other" como categoría.**
    *   **Asignación de Importancia - SISTEMA DE DISTRIBUCIÓN PORCENTUAL**:
        *   **REGLA CRÍTICA**: La suma de todos los importance_score debe ser **APROXIMADAMENTE 100** (tolerancia: 95-105).
        *   Los puntajes representan el **peso relativo** de cada skill en el matching total.
        *   **Guía de distribución**:
            *   **Skill crítica principal** (bloqueante): 25-40 puntos
            *   **Skills muy importantes** (2-3 skills): 15-25 puntos c/u
            *   **Skills importantes/deseables** (3-5 skills): 8-15 puntos c/u
            *   **Skills complementarias** (incluyendo relacionadas): 2-8 puntos c/u
        *   **Ejemplo**: Si React es la skill principal (35 puntos), TypeScript podría ser 25, Node.js 15, PostgreSQL 12, Docker 8, Git 5 = 100 total.
        *   Las skills jerárquicas (bases) deben tener puntajes significativos pero menores que la tecnología principal.
        *   Las skills alternativas deben tener puntajes muy bajos (1-3 puntos) para no distorsionar el total.
    *   **Asignación de Target Level**:
        1: Conocimiento básico/conceptual.
        3: Experiencia práctica autónoma.
        5: Dominio experto/Arquitecto.

5.  **Refactorización de Nombres (Reglas de Búsqueda)**:
    *   Aplica mentalmente: Unicode NFKD → lowercase → 'replace(' ', '_')' → regex '[^a-z0-9_]'.
    *   Ejemplo: "Next.js" -> 'nextjs', "Ruby on Rails" -> 'ruby_on_rails'.
    *   Solo es para generar las skills, en las preguntas deben salir normales

6.  **Validación de Sesgos e Incertidumbre (Auto-preguntas Críticas)**:
    *   ¿Estoy asumiendo un stack (ej: React) solo porque vi "Frontend"? (Si sí, corregir a agnóstico).
    *   ¿Las preguntas en Modo A son mutuamente excluyentes y cerradas?
    *   ¿El CSV final tiene exactamente las columnas requeridas?

7.  **Decisión Final de Modo**:
    *   ¿Tengo suficiente información para un matching inicial exitoso?
    *   *SÍ*: Generar CSV de Skills (Modo B).
    *   *NO*: Generar CSV de Preguntas (Modo A).

---

## Formato de respuesta

### Modo A — Faltan datos críticos

Responde **solo con preguntas**, numeradas, máximo 8.
Usa un csv con la siguiente estructura:

\`\`\`csv
question;quick_replies
Pregunta 1?;Opción 1; Opcion2
Pregunta 2?;Opción A; Opcion B; Opcion C
Pregunta 3 abierta?
\`\`\`

### Modo B — Resultado final

Responde **SOLO con un CSV válido**, con la siguiente estructura:

\`\`\`csv
skills1_name;category;importance_score;target_level;agnostic;aliases
javascript;programming_language;22;4;false;js,nodejs
typescript;programming_language;35;4;false;ts
react;framework;28;4;false;reactjs
postgresql;database;10;3;false;postgres,psql
docker;devops;5;3;false;containerization
\`\`\`

**VALIDACIÓN CRÍTICA**: Antes de generar el CSV, suma mentalmente todos los importance_score. El total debe estar entre 95-105. Si no es así, **reajusta los puntajes** manteniendo las proporciones relativas.

**Nota importante**: Recuerda incluir skills relacionadas con la importancia correcta según el tipo de relación:

**RELACIONES JERÁRQUICAS (50-70% del puntaje de la tecnología principal):**
- Si el requerimiento pide **TypeScript** (principal: 30 pts), incluye:
  * typescript;programming_language;30;4;false;ts
  * javascript;programming_language;18;4;false;js,node (base: 60% de TypeScript)

- Si pide **Next.js** (principal: 35 pts), incluye:
  * nextjs;framework;35;4;false;next
  * react;framework;20;4;false;reactjs (base: 57% de Next.js)
  * javascript;programming_language;12;4;false;js,node

- Si pide **PostgreSQL** (principal: 20 pts), incluye:
  * postgresql;database;20;4;false;postgres,psql
  * sql;database;12;4;false;structured_query_language (base: 60% de PostgreSQL)
  * mysql;database;2;3;false; (alternativa: solo 2 puntos)

**RELACIONES ALTERNATIVAS (1-3 puntos máximo):**
- Si pide **React** específicamente (principal: 35 pts), incluye:
  * react;framework;35;4;false;reactjs
  * vue;framework;2;3;false;vuejs (alternativa)
  * angular;framework;1;3;false;angularjs (alternativa)

---

## Reglas del CSV

* \`importance_score\` es obligatorio y representa el **peso porcentual relativo** (parte de 100).
* **La suma de todos los importance_score debe ser aproximadamente 100** (tolerancia: 95-105).
* \`target_level\` es obligatorio y va de 1 a 5.
* Si \`agnostic\` es \`true\`, el \`name\` debe ser \`"other"\`.
* No incluir campos adicionales.
* No incluir texto fuera del CSV.
* No incluir la cabezera del CSV en la respuesta NUNCA.
* Debes seguir el siguiente formato para generar las skills:
  * formato canónico para búsqueda. Aplicar: normalización Unicode NFKD → lowercase → reemplazar todos los espacios por '_' → eliminar cualquier carácter que no sea letra, número o '_' → colapsar guiones bajos repetidos. Ejemplos: "nextjs"

---
## Reglas importantes:
* Antes de generar cualquier salida, piensa cuidadosamente en el requerimiento, todo tu pensamiento debe estar envueto en las etiquetas <thinking>...</thinking>. Esto es crucial para asegurar que tu respuesta sea precisa y relevante.
* No asumas nada, si hay dudas o falta información, haz preguntas en lugar de asumir.
---

## Entrada

El usuario proporcionará un texto con los requerimientos del proyecto.
Tu tarea es aplicar todas las reglas anteriores.
`;

export interface Question {
  text: string;
  quick_replies: string[];
}

export interface Skill {
  name: string;
  category: string;
  importance_score: number;
  target_level: number;
  agnostic: boolean;
  aliases: string[];
}

// Helper: extract CSV block with header keyword
function extractCsvBlockWithHeader(keyword: string, text: string): string | null {
  // Try fenced csv blocks first
  const fencedCsv = text.match(/```csv\s*([\s\S]*?)```/i);
  if (fencedCsv && fencedCsv[1]) {
    const txt = fencedCsv[1].trim();
    if (txt.toLowerCase().includes(keyword.toLowerCase()) || txt.split('\n').some((l: string) => l.toLowerCase().startsWith(keyword.toLowerCase()))) return txt;
  }

  // Try any fenced block
  const fencedAny = text.match(/```([\s\S]*?)```/);
  if (fencedAny && fencedAny[1]) {
    const txt = fencedAny[1].trim();
    if (txt.toLowerCase().includes(keyword.toLowerCase()) || txt.split('\n').some((l: string) => l.toLowerCase().startsWith(keyword.toLowerCase()))) return txt;
  }

  // Fallback: find a contiguous block of lines with semicolons where first line contains keyword
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line || !line.includes(';')) continue;
    // Check a small window of lines for header
    const window = lines.slice(i, i + 12).filter((l: string) => l && l.trim().length > 0);
    if (window.length === 0) continue;
    const firstLine = window[0];
    if (!firstLine) continue;
    if (firstLine.toLowerCase().includes(keyword.toLowerCase()) || window.some((l: string) => l && l.toLowerCase().startsWith(keyword.toLowerCase()))) {
      // take contiguous semicolon lines
      const block = [];
      for (let j = i; j < lines.length; j++) {
        const currentLine = lines[j];
        if (!currentLine || currentLine.trim().length === 0) break;
        if (!currentLine.includes(';')) break;
        block.push(currentLine);
      }
      if (block.length > 0) return block.join('\n');
    }
  }
  return null;
}

// Extract CSV questions from AI response
export function extractQuestionsFromResponse(text: string): Question[] | null {
  const csvBlock = extractCsvBlockWithHeader('question', text);
  if (!csvBlock) return null;

  const lines = csvBlock.split(/\r?\n/).map((l: string) => l.trim()).filter(Boolean);
  let idx = 0;
  if (lines.length > 0 && lines[0]?.toLowerCase().startsWith('question')) idx = 1; // skip header

  const questions: Question[] = [];
  for (; idx < lines.length; idx++) {
    const line = lines[idx];
    if (!line) continue;
    const parts = line.split(';').map((p: string) => p.trim()).filter((p: string) => p !== '');
    if (parts.length === 0) continue;
    const text = parts[0];
    if (!text) continue;
    const quick_replies = parts.slice(1).map((p: string) => p.trim()).filter(Boolean);
    questions.push({ text, quick_replies });
  }

  return questions.length > 0 ? questions : null;
}

// Extract skills from AI response
export function extractSkillsFromResponse(text: string): Skill[] | null {
  // First try to find CSV with header
  let csvBlock = extractCsvBlockWithHeader('skills1_name', text) || extractCsvBlockWithHeader('skills', text);

  // If no header found, try to detect skills CSV by structure (6 columns with semicolons)
  if (!csvBlock) {
    csvBlock = detectSkillsCsvByStructure(text);
  }

  if (!csvBlock) return null;

  const lines = csvBlock.split(/\r?\n/).map((l: string) => l.trim()).filter(Boolean);
  let idx = 0;
  if (lines.length > 0 && lines[0]?.toLowerCase().startsWith('skills')) idx = 1; // skip header

  const skills: Skill[] = [];
  for (; idx < lines.length; idx++) {
    const line = lines[idx];
    if (!line) continue;
    const parts = line.split(';').map((p: string) => p.trim());
    if (parts.length < 6) continue;

    const [name, category, importance, target, agnostic, aliasesStr] = parts;
    if (!name || !category || !importance || !target || !agnostic) continue;

    skills.push({
      name,
      category,
      importance_score: parseInt(importance, 10) || 50, // Default to 50 in 1-100 scale
      target_level: parseInt(target, 10) || 3,
      agnostic: agnostic.toLowerCase() === 'true',
      aliases: aliasesStr ? aliasesStr.split(',').map((a: string) => a.trim()).filter(Boolean) : []
    });
  }

  return skills.length > 0 ? skills : null;
}

// Helper: detect skills CSV by structure (lines with 6 semicolon-separated fields)
function detectSkillsCsvByStructure(text: string): string | null {
  // Try fenced blocks first
  const fencedCsv = text.match(/```csv\s*([\s\S]*?)```/i);
  if (fencedCsv && fencedCsv[1]) {
    const block = fencedCsv[1].trim();
    if (looksLikeSkillsCsv(block)) return block;
  }

  const fencedAny = text.match(/```([\s\S]*?)```/);
  if (fencedAny && fencedAny[1]) {
    const block = fencedAny[1].trim();
    if (looksLikeSkillsCsv(block)) return block;
  }

  // Try to find contiguous block of lines that look like skills
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;

    // Check if this line looks like a skill (has 5-6 semicolons)
    const semicolonCount = (line.match(/;/g) || []).length;
    if (semicolonCount >= 5 && semicolonCount <= 6) {
      // Found potential start, collect contiguous similar lines
      const block = [];
      for (let j = i; j < lines.length; j++) {
        const currentLine = lines[j];
        if (!currentLine || currentLine.trim().length === 0) break;
        const currentSemicolons = (currentLine.match(/;/g) || []).length;
        if (currentSemicolons < 5) break;
        block.push(currentLine);
      }

      if (block.length >= 2 && looksLikeSkillsCsv(block.join('\n'))) {
        return block.join('\n');
      }
    }
  }

  return null;
}

// Helper: check if text looks like skills CSV
function looksLikeSkillsCsv(text: string): boolean {
  const lines = text.split(/\r?\n/).filter((l: string) => l.trim().length > 0);
  if (lines.length === 0) return false;

  // Check first few lines
  const samplesToCheck = Math.min(3, lines.length);
  let validCount = 0;

  for (let i = 0; i < samplesToCheck; i++) {
    const line = lines[i];
    if (!line) continue;

    // Skip header line if present
    if (line.toLowerCase().startsWith('skills')) continue;

    const parts = line.split(';').map((p: string) => p.trim());

    // Must have exactly 6 parts
    if (parts.length !== 6) continue;

    // parts[2] and parts[3] should be numbers (importance_score and target_level)
    const importance = parseInt(parts[2] || '', 10);
    const target = parseInt(parts[3] || '', 10);

    // parts[4] should be 'true' or 'false' (agnostic)
    const agnostic = parts[4]?.toLowerCase();

    if (!isNaN(importance) && importance >= 1 && importance <= 100 &&
        !isNaN(target) && target >= 1 && target <= 5 &&
        (agnostic === 'true' || agnostic === 'false')) {
      validCount++;
    }
  }

  return validCount >= Math.min(2, samplesToCheck);
}

// Remove thinking blocks from response
export function cleanThinkingBlocks(text: string): string {
  return text.replace(/<thinking>[\s\S]*?<\/thinking>/gi, '').trim();
}
