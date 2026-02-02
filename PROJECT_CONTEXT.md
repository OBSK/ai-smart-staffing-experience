# SMART STAFFING AI EXPERIENCE (SSX-AI) - Contexto Técnico Completo

> **Documento de Referencia para IA y Desarrollo Avanzado**
> Versión: 2.0 | Última actualización: Febrero 2026

---

## 📋 TABLA DE CONTENIDOS

1. [Resumen Ejecutivo](#resumen-ejecutivo)
2. [Arquitectura del Sistema](#arquitectura-del-sistema)
3. [Stack Tecnológico](#stack-tecnológico)
4. [Modelo de Datos y Firebase](#modelo-de-datos-y-firebase)
5. [Sistema de Inteligencia Artificial](#sistema-de-inteligencia-artificial)
6. [Flujos Principales](#flujos-principales)
7. [Estructura del Proyecto](#estructura-del-proyecto)
8. [Convenciones y Patrones](#convenciones-y-patrones)
9. [Comandos y Scripts Importantes](#comandos-y-scripts-importantes)
10. [Contexto de Negocio](#contexto-de-negocio)

---

## 🎯 RESUMEN EJECUTIVO

### Propósito del Proyecto
**Smart Staffing AI Experience (SSX-AI)** es una plataforma de IA generativa diseñada para revolucionar el proceso de asignación de talento a proyectos y servicios en NTT DATA. Transforma el staffing manual tradicional en un servicio inteligente mediante:

- **Comprensión natural de requerimientos** (chat + documentos)
- **Matching basado en embeddings y feedback histórico**
- **Generación de explicaciones personalizadas por IA**
- **Flujo end-to-end gestionado desde una plataforma unificada**

### Objetivos Principales
1. **Para Clientes**: Experiencia moderna, transparente y ágil en la contratación de servicios profesionales
2. **Para NTT DATA**: Optimización del uso del talento, insights estratégicos sobre demanda y diferenciación competitiva
3. **Para Desarrolladores**: Mayor visibilidad de oportunidades y feedback continuo para mejora profesional

### Estado Actual
- **Fase**: Hackathon/MVP
- **Infraestructura**: Turborepo monorepo con Next.js 15 (App Router)
- **Base de datos**: Firebase Firestore (NoSQL)
- **Despliegue**: Desarrollo local, preparado para Vercel

---

## 🏗️ ARQUITECTURA DEL SISTEMA

### Arquitectura Monorepo (Turborepo)

```
ssx-ai/
├── apps/
│   ├── web/              # Next.js 15 (Frontend + API Routes)
│   └── backend/          # Node.js service (aXet integration)
├── packages/
│   ├── ui/               # Componentes compartidos
│   ├── eslint-config/    # Configuraciones de linting
│   └── typescript-config/ # Configuraciones de TypeScript
├── scripts/              # Scripts de utilidad (Firebase, skills)
├── docs/                 # Documentación (PRD completo)
└── stitch_views/         # Vistas legacy (HTML)
```

### Arquitectura de Aplicación Web (apps/web)

```
apps/web/
├── app/                          # Next.js 15 App Router
│   ├── dashboard/                # Panel de control NTT
│   │   ├── talent-pool/          # Vista de pool de talento
│   │   ├── approvals/            # Aprobaciones de asignaciones
│   │   └── feedback-queue/       # Cola de feedback
│   ├── developer/                # Perfil de desarrollador
│   │   └── _components/          # Componentes específicos
│   ├── feedback/                 # Sistema de feedback
│   │   ├── project-evaluation/   # Evaluación de proyectos
│   │   ├── evaluate/             # Flujo de evaluación
│   │   └── processing/           # Procesamiento de feedback
│   ├── search-match/             # Sistema de búsqueda y matching
│   │   ├── discovery/            # Descubrimiento de requerimientos
│   │   ├── matching/             # Matching de candidatos
│   │   ├── candidate/            # Vista de candidatos
│   │   └── access/               # Control de acceso
│   └── employees/                # Gestión de empleados (legacy)
├── components/                   # Componentes compartidos
├── lib/                          # Utilidades y configuración
│   ├── firebase.ts               # Configuración de Firebase
│   └── skillsAgent.ts            # Lógica del agente de skills
└── types/                        # Definiciones de tipos
    └── db-schema.ts              # Schema de Firestore
```

### Arquitectura Backend (apps/backend)

```
apps/backend/
├── src/
│   ├── AxetClient.js            # Cliente para aXet (NTT AI Platform)
│   └── auth/
│       └── oktaDeviceCode.js    # Autenticación Okta Device Code Flow
├── index.js                      # Entry point
└── test-api.js                   # Tests de API
```

---

## 💻 STACK TECNOLÓGICO

### Frontend
| Tecnología | Versión | Uso |
|------------|---------|-----|
| **Next.js** | 16.1.0 | Framework React con SSR/SSG, App Router |
| **React** | 19.2.0 | Biblioteca UI |
| **TypeScript** | 5.9.2 | Type safety |
| **Tailwind CSS** | 4.1.18 | Styling utility-first |
| **Framer Motion** | 12.26.2 | Animaciones |

### Backend & Database
| Tecnología | Uso |
|------------|-----|
| **Firebase Firestore** | Base de datos NoSQL en tiempo real |
| **Firebase Storage** | Almacenamiento de archivos (logos, avatares) |
| **Node.js** | Runtime para backend services |

### AI & ML
| Componente | Implementación |
|------------|----------------|
| **aXet Platform** | Plataforma de IA de NTT DATA (integración con Okta) |
| **OpenAI GPT-4** | Motor de LLM para análisis y generación |
| **Skills Agent** | Agente especializado en extracción y matching de skills |
| **Embeddings** | Vectorización de perfiles y requerimientos (planificado) |

### Build & DevOps
| Herramienta | Uso |
|-------------|-----|
| **Turborepo** | Monorepo build system con caching |
| **pnpm** | Package manager (9.0.0) |
| **ESLint** | Linting |
| **Prettier** | Code formatting |

---

## 🗄️ MODELO DE DATOS Y FIREBASE

### Colecciones Principales

#### 1. **developers** (Colección raíz)
Representa perfiles de desarrolladores/empleados.

```typescript
interface EmployeeProfile {
  uid: string;                    // ID único (doc id)
  displayName: string;            // "Ana Martínez"
  roleTitle?: string;             // "Senior Full-Stack Architect"
  bio?: string;
  avatarUrl?: string;
  totalXP?: number;               // XP acumulado global
  currentLevel?: number;          // Nivel de gamificación
  primaryStack?: string[];        // ["Java", "React", "AWS"]
  location?: string;
  availability?: "available" | "busy" | "open";
  lastActive?: Timestamp;
  updatedAt?: Timestamp;
}
```

#### 2. **developers/{uid}/skills** (Subcolección)
Skills individuales de cada desarrollador.

```typescript
interface DeveloperSkill {
  id: string;                     // slug: "java_ee"
  name: string;                   // "Java EE"
  category: "primary" | "cloud" | "framework" | "language" | "tool";
  level: number;                  // 1-5 (visual dots)
  xp?: number;                    // XP específico de esta skill
  verified?: boolean;             // Validación externa
  lastUsedDate?: Timestamp;
  projectCount?: number;          // Veces usado en proyectos
}
```

#### 3. **developers/{uid}/projects** (Subcolección)
Experiencia en proyectos.

```typescript
interface ProjectExperience {
  id: string;
  title: string;                  // "Financial Nexus Cloud"
  description?: string;
  startDate?: Timestamp;
  endDate?: Timestamp;
  duration?: string;              // "14 Months"
  industry?: string;              // "Fintech", "Healthcare"
  logoUrl?: string;
  autoSynced?: boolean;           // Sincronizado automáticamente
  relatedSkills?: string[];       // IDs de skills
}
```

#### 4. **developers/{uid}/work_evidence** (Subcolección)
Evidencia de trabajo (inputs para IA).

```typescript
interface WorkEvidence {
  id: string;
  developerId: string;
  type: "text" | "jira" | "github" | "document";
  content: string;                // Texto libre o metadata
  timestamp: Timestamp;
  processed?: boolean;            // Procesado por IA
  extractedSkills?: string[];     // Skills extraídas
}
```

#### 5. **developers/{uid}/feedbacks** (Subcolección)
Feedback recibido de clientes/proyectos.

```typescript
interface Feedback {
  id: string;
  projectId?: string;
  rating: number;                 // 1-5
  comment?: string;
  strengths?: string[];
  improvements?: string[];
  timestamp: Timestamp;
}
```

#### 6. **employees** (Colección legacy)
Datos de empleados en formato alternativo (JSON plano). Se usa en algunas vistas legacy.

```typescript
interface Employee {
  id: string;
  name: string;
  fullName: string;
  profileImage?: string;
  role: string;
  yearsExperience: number;
  location: { city: string; country: string };
  availability: string;
  skillNames: string[];           // Array plano de nombres
  skills: Array<{                 // Skills con metadata
    name: string;
    category: string;
    level: number;
    xp?: number;
    verified?: boolean;
    projectCount?: number;
  }>;
  assignment: {
    assigned: boolean;
    client?: string;
  };
}
```

### Configuración de Firebase

**Archivo**: [apps/web/lib/firebase.ts](apps/web/lib/firebase.ts)

```typescript
// Variables de entorno requeridas
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
```

**Exports principales**:
- `db`: Instancia de Firestore
- `storage`: Instancia de Firebase Storage

### Patrones de Uso de Firebase

#### Lectura de datos en tiempo real (onSnapshot)
```typescript
const unsubscribe = onSnapshot(
  doc(db, "developers", uid),
  (docSnap) => {
    if (docSnap.exists()) {
      const data = docSnap.data();
      // Procesar datos
    }
  }
);
```

#### Escritura de datos
```typescript
await updateDoc(doc(db, "developers", uid), {
  displayName: "Nuevo Nombre",
  updatedAt: serverTimestamp()
});
```

#### Queries complejas
```typescript
const q = query(
  collection(db, "employees"),
  where("availability", "==", "available"),
  orderBy("yearsExperience", "desc")
);
const snapshot = await getDocs(q);
```

---

## 🤖 SISTEMA DE INTELIGENCIA ARTIFICIAL

### Componentes de IA

#### 1. **Skills Agent** ([apps/web/lib/skillsAgent.ts](apps/web/lib/skillsAgent.ts))

**Propósito**: Agente experto en convertir requerimientos de proyectos en un conjunto estructurado de skills para matching de candidatos.

**Responsabilidades**:
1. ✅ Detectar información faltante y hacer preguntas de aclaración
2. ✅ Extraer y normalizar skills (técnicas y no técnicas)
3. ✅ Asignar importancia relativa (`importance_score`) que sume ~100
4. ✅ Asignar nivel objetivo (`target_level` 1-5) según seniority
5. ✅ Identificar skills relacionadas (jerárquicas y alternativas)
6. ✅ Generar skills exactas para matching preciso

**Sistema de Puntuación** (CRÍTICO):
- **Total de importance_score debe sumar ~100** (tolerancia 95-105)
- Los scores representan **peso porcentual relativo**
- Distribución típica:
  - Skill crítica principal: 25-40 puntos
  - Skills muy importantes (2-3): 15-25 puntos c/u
  - Skills importantes (3-5): 8-15 puntos c/u
  - Skills complementarias: 2-8 puntos c/u

**Tipos de Relaciones entre Skills**:

**A) Relaciones Jerárquicas (Importancia ALTA: 50-70% del principal)**
- Tecnología superior implica conocimiento de la base
- Ejemplos:
  - TypeScript (30 pts) → JavaScript (18 pts = 60%)
  - Next.js (35 pts) → React (20 pts = 57%)
  - NestJS (28 pts) → Node.js (15 pts = 54%)
  - PostgreSQL (20 pts) → SQL (12 pts = 60%)

**B) Relaciones Alternativas (Importancia BAJA: 1-3 puntos)**
- Tecnologías competidoras que resuelven el mismo problema
- Ejemplos:
  - React (35 pts) → Vue (2 pts), Angular (1 pt)
  - PostgreSQL (20 pts) → MySQL (2 pts)
  - AWS (25 pts) → Azure (2 pts), GCP (1 pt)

**Proceso de Razonamiento** (dentro de `<thinking>...</thinking>`):

1. **Deconstrucción del Requerimiento**:
   - Rol objetivo
   - Seniority implícito/explícito (1-5)
   - Contexto del producto (SaaS, Mobile, Infra, IA, FinTech)
   - Cultura/Metodología (Agile, Scrum, Kanban)
   - ⚠️ **IGNORAR** modalidad de trabajo (remoto/presencial/híbrido)

2. **Auditoría de Información**:
   - ¿Falta lenguaje principal?
   - ¿Falta tipo de BD?
   - ¿Falta entorno de despliegue?
   - ¿Seniority no claro?

3. **Extracción de Skills**:
   - Skills explícitas (mencionadas directamente)
   - Skills implícitas (deducidas del contexto)
   - Skills jerárquicas (bases/dependencias)
   - Skills alternativas (competidoras)
   - Skills transversales (SQL para cualquier BD relacional)

4. **Normalización**:
   - Categorización estricta (NO usar "other" como categoría)
   - Asignación de importancia (sistema de 100 puntos)
   - Asignación de target_level (1-5)
   - Campo `agnostic: true` solo cuando no se especifica proveedor
   - Nombre normalizado: Unicode NFKD → lowercase → espacios a `_` → solo `[a-z0-9_]`

**Formatos de Salida**:

**Modo A - Preguntas** (cuando falta información):
```csv
question;quick_replies
¿Qué lenguaje de programación principal?;JavaScript;Python;Java;C#
¿Qué tipo de base de datos?;Relacional (SQL);NoSQL;Ambas
¿Nivel de seniority requerido?;Junior (1-2 años);Mid (3-5 años);Senior (5+ años)
```

**Modo B - Skills Finales**:
```csv
javascript;programming_language;22;4;false;js,nodejs
typescript;programming_language;35;4;false;ts
react;framework;28;4;false;reactjs
postgresql;database;10;3;false;postgres,psql
docker;devops;5;3;false;containerization
```

**Validación Crítica antes de generar CSV**:
- ✅ Suma de importance_score ≈ 100 (95-105)
- ✅ Cada skill tiene category válido (NO "other")
- ✅ Skills agnósticas tienen `name: "other"` y `agnostic: true`
- ✅ Skills jerárquicas tienen importancia significativa (50-70% del principal)
- ✅ Skills alternativas tienen importancia baja (1-3 puntos)

#### 2. **aXet Client** ([apps/backend/src/AxetClient.js](apps/backend/src/AxetClient.js))

**Propósito**: Cliente para integración con aXet, la plataforma de IA de NTT DATA.

**Características**:
- ✅ Autenticación Okta Device Code Flow
- ✅ Gestión automática de tokens (refresh, cache en disco)
- ✅ Endpoints disponibles:
  - Core API: `https://axet.nttdata.com/api/core`
  - Manager API: `https://axet.nttdata.com/api/enabler-manager`
  - LLM API: `https://axet.nttdata.com/api/llm-enabler`

**Configuración**:
```javascript
const client = new AxetClient({
  okta: {
    issuer: 'https://onentt.okta.com/oauth2/ausf3mzucjRGKYWLy417',
    clientId: '0oafbxnffaeuydB7l417',
    scopes: ['openid', 'profile', 'offline_access']
  }
});
```

**Flujo de Autenticación**:
1. Intenta cargar token desde memoria
2. Si no existe, carga desde disco (`.axet/token.json`)
3. Si token expirado, intenta refresh
4. Si refresh falla, inicia Device Code Login
5. Usuario autoriza en navegador
6. Token guardado en memoria y disco

**Métodos Principales**:
- `getAccessToken()`: Obtiene token válido (maneja refresh automático)
- `getUserInfo()`: Obtiene información del usuario autenticado
- `_refreshToken(refreshToken)`: Refresca token expirado

#### 3. **Sistema de Matching** ([apps/web/app/search-match/matching/](apps/web/app/search-match/matching/))

**Archivo clave**: `utils/calculateMatchScore.ts`

**Algoritmo de Matching**:

```typescript
function calculateMatchScore(
  employee: Employee,
  requiredSkills: Skill[],
  searchedSkillNames: string[]
) {
  // 1. NORMALIZACIÓN
  const normalizedSearched = searchedSkillNames.map(normalizeSkillName);

  // 2. CÁLCULO DE MATCH
  let totalScore = 0;
  let maxPossibleScore = 0;

  for (const reqSkill of requiredSkills) {
    maxPossibleScore += reqSkill.importance_score;

    // Buscar skill en empleado (por nombre o aliases)
    const empSkill = findSkill(employee, reqSkill);

    if (empSkill) {
      // Componente de skill (60%)
      const skillScore = calculateSkillComponent(
        empSkill.level,
        reqSkill.target_level,
        reqSkill.importance_score
      );

      // Componente de experiencia (40%)
      const expScore = calculateExperienceComponent(
        empSkill.xp || 0,
        reqSkill.xp || 0,
        reqSkill.importance_score
      );

      totalScore += (skillScore * 0.6) + (expScore * 0.4);
    }
  }

  // 3. NORMALIZACIÓN A PORCENTAJE
  const matchScore = (totalScore / maxPossibleScore) * 100;

  return { matchScore, details: ... };
}
```

**Componentes del Score**:
- **60%**: Nivel de skill (1-5) vs nivel objetivo
- **40%**: Experiencia (XP/tiempo) en la skill

**Penalizaciones/Bonos**:
- ✅ Skill verificada: +5% en ese componente
- ⚠️ Nivel inferior al objetivo: Score reducido proporcionalmente
- ⚠️ Sin experiencia reciente: Penalización en componente de XP

#### 4. **Scripts de Análisis de Skills** ([scripts/](scripts/))

**Archivo principal**: `analyze-and-generate-skills.js`

**Propósito**: Análisis inteligente de perfiles de usuarios para generar skills especializadas automáticamente.

**Detección de Especializaciones**:
```javascript
const isFullStack = allText.includes('full') && allText.includes('stack');
const isBackend = allText.includes('backend') || allText.includes('server');
const isFrontend = allText.includes('frontend') || allText.includes('ui');
const isArchitect = allText.includes('architect');
const isDevOps = allText.includes('devops') || allText.includes('sre');
const isData = allText.includes('data') || allText.includes('analytics');
const isMobile = allText.includes('mobile') || allText.includes('ios');
const isCloud = allText.includes('cloud') || allText.includes('aws');
```

**Generación Inteligente de Skills**:
- Analiza contexto (rol, proyectos, experiencia)
- Identifica patrones en skills existentes
- Genera skills complementarias
- Normaliza nombres según estándar
- Asigna importancia, nivel, y aliases

**Otros Scripts Importantes**:
- `enhance-users-skills.js`: Enriquece skills de usuarios
- `diversify-skill-levels.js`: Diversifica niveles de skills
- `add-frontend-base-skills.js`: Agrega skills base de frontend
- `fetch-and-enhance-users.js`: Obtiene y mejora perfiles de usuarios

---

## 🔄 FLUJOS PRINCIPALES

### 1. Flujo de Discovery (Descubrimiento de Requerimientos)

**Ruta**: `/search-match/discovery`

1. **Input del Usuario**:
   - Cliente describe requerimiento en lenguaje natural
   - Puede adjuntar documentos (SOW, RFP, E2E)

2. **Procesamiento con Skills Agent**:
   - Análisis del requerimiento en `<thinking>`
   - Detección de información faltante
   - **Modo A**: Genera preguntas de aclaración (CSV)
   - **Modo B**: Genera skills estructuradas (CSV)

3. **Refinamiento Iterativo**:
   - Usuario responde preguntas
   - Agent refina entendimiento
   - Repite hasta tener información suficiente

4. **Resultado Final**:
   - Set de skills con importance_score (suma ~100)
   - Skills normalizadas y categorizadas
   - Guardado en sessionStorage como `discoveredSkills`

### 2. Flujo de Matching (Búsqueda de Candidatos)

**Ruta**: `/search-match/matching`

1. **Carga de Skills Requeridas**:
   ```typescript
   const storedSkills = sessionStorage.getItem("discoveredSkills");
   const requiredSkills: Skill[] = JSON.parse(storedSkills);
   ```

2. **Query a Firebase**:
   ```typescript
   const employeesRef = collection(db, "employees");
   const snapshot = await getDocs(employeesRef);
   ```

3. **Cálculo de Match Score** (para cada empleado):
   ```typescript
   const { matchScore, details } = calculateMatchScore(
     employee,
     requiredSkills,
     searchedSkillNames
   );
   ```

4. **Filtrado y Ordenamiento**:
   - Filtro opcional por score mínimo (ej: >35%)
   - Ordenamiento descendente por matchScore
   - Filtros adicionales: disponibilidad, ubicación, seniority

5. **Visualización de Resultados**:
   - Grid de cards de candidatos
   - Match score visualizado (color-coded)
   - Skills matched destacadas
   - Botón "View Profile" y "Schedule Interview"

### 3. Flujo de Perfil de Desarrollador

**Ruta**: `/developer?id={userId}`

1. **Carga de Datos en Tiempo Real**:
   ```typescript
   onSnapshot(doc(db, "employees", userId), (docSnap) => {
     const profile = docSnap.data();
     // Actualizar estado
   });
   ```

2. **Secciones del Perfil**:
   - **ProfileCard**: Info básica, avatar, rol, bio
   - **SkillsPanel**: Skills categorizadas con niveles visuales (dots)
   - **ProjectExperiencePanel**: Timeline de proyectos
   - **SkillEvolutionHub**: Progreso y timeline de skills

3. **Acciones Disponibles**:
   - ✏️ Editar perfil básico
   - ➕ Agregar nueva skill (AddSkillModal)
   - ➕ Agregar proyecto (AddProjectModal)
   - 📊 Ver análisis de skills (AnalysisModal)
   - ✅ Revisar cambios (ReviewModal)

4. **Gamificación**:
   - XP por skill
   - Nivel global del desarrollador
   - Skills verificadas (badge)
   - Conteo de proyectos por skill

### 4. Flujo de Feedback

**Ruta**: `/feedback/project-evaluation`

1. **Selección de Proyecto**:
   - Lista de proyectos completados
   - Filtros por fecha, cliente, desarrollador

2. **Evaluación**:
   - Rating 1-5 estrellas
   - Comentarios libres
   - Fortalezas (multi-select)
   - Áreas de mejora (multi-select)

3. **Procesamiento**:
   - Guardado en `developers/{uid}/feedbacks`
   - Actualización de match score para futuros matchings
   - Notificación al desarrollador (planificado)

4. **Flujo de Processing**:
   - Estado "processing" mientras se analiza con IA
   - Extracción de insights
   - Actualización de perfil basado en feedback

### 5. Flujo de Dashboard (NTT Manager)

**Ruta**: `/dashboard/talent-pool`

1. **Vista de Pool de Talento**:
   - Todos los desarrolladores disponibles
   - Filtros por skills, experiencia, ubicación
   - Indicadores de disponibilidad

2. **Dashboard de Aprobaciones** (`/dashboard/approvals`):
   - Solicitudes de asignación pendientes
   - Información de candidato y proyecto
   - Acciones: Aprobar/Rechazar

3. **Cola de Feedback** (`/dashboard/feedback-queue`):
   - Feedback pendiente de revisión
   - Priorización por importancia
   - Acciones: Revisar/Procesar

---

## 📁 ESTRUCTURA DEL PROYECTO

### Jerarquía Completa

```
ai-smart-staffing-experience/
├── apps/
│   ├── web/                      # Next.js 15 App
│   │   ├── app/
│   │   │   ├── layout.tsx        # Root layout
│   │   │   ├── globals.css       # Estilos globales
│   │   │   ├── dashboard/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx      # Redirige a /talent-pool
│   │   │   │   ├── template.tsx
│   │   │   │   ├── talent-pool/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── approvals/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── feedback-queue/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── components/
│   │   │   │       └── DashboardNav.tsx
│   │   │   ├── developer/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx      # Vista principal de perfil
│   │   │   │   ├── _types.ts     # Tipos específicos
│   │   │   │   └── _components/
│   │   │   │       ├── DeveloperNavbar.tsx
│   │   │   │       ├── ProfileCard.tsx
│   │   │   │       ├── SkillsPanel.tsx
│   │   │   │       ├── ProjectExperiencePanel.tsx
│   │   │   │       ├── SkillEvolutionHub.tsx
│   │   │   │       ├── SkillTag.tsx
│   │   │   │       └── Modals/
│   │   │   │           ├── AnalysisModal.tsx
│   │   │   │           ├── ReviewModal.tsx
│   │   │   │           ├── SkillsModal.tsx
│   │   │   │           ├── AddSkillModal.tsx
│   │   │   │           └── AddProjectModal.tsx
│   │   │   ├── feedback/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx      # Redirige a /project-evaluation
│   │   │   │   ├── template.tsx
│   │   │   │   ├── README.md
│   │   │   │   ├── NAVIGATION.md
│   │   │   │   ├── project-evaluation/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── evaluate/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── processing/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── complete/
│   │   │   │       └── page.tsx
│   │   │   ├── search-match/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   ├── template.tsx
│   │   │   │   ├── discovery/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   └── components/
│   │   │   │   ├── matching/
│   │   │   │   │   ├── page.tsx  # ⭐ Sistema de matching
│   │   │   │   │   ├── types.ts
│   │   │   │   │   ├── utils/
│   │   │   │   │   │   ├── calculateMatchScore.ts
│   │   │   │   │   │   └── mapEmployeeToCandidate.ts
│   │   │   │   │   └── components/
│   │   │   │   │       ├── SearchHeader.tsx
│   │   │   │   │       ├── CandidateCard.tsx
│   │   │   │   │       ├── RefineSkillsModal.tsx
│   │   │   │   │       └── AvailabilityCard.tsx
│   │   │   │   ├── candidate/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── access/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── components/
│   │   │   │       └── ScheduleInterviewModal.tsx
│   │   │   └── employees/
│   │   │       ├── page.tsx      # Vista legacy
│   │   │       ├── page.module.css
│   │   │       └── employees.json
│   │   ├── components/
│   │   │   └── Modal.tsx         # Componente modal reutilizable
│   │   ├── lib/
│   │   │   ├── firebase.ts       # ⭐ Configuración de Firebase
│   │   │   └── skillsAgent.ts    # ⭐ Agente de skills (prompts)
│   │   ├── types/
│   │   │   └── db-schema.ts      # ⭐ Schema de Firestore
│   │   ├── public/
│   │   ├── next.config.js
│   │   ├── tsconfig.json
│   │   └── package.json
│   └── backend/                  # Node.js Backend
│       ├── src/
│       │   ├── AxetClient.js     # ⭐ Cliente aXet
│       │   └── auth/
│       │       └── oktaDeviceCode.js  # ⭐ Auth Okta
│       ├── index.js
│       ├── test-api.js
│       └── package.json
├── packages/
│   ├── ui/
│   │   ├── src/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── code.tsx
│   │   └── package.json
│   ├── eslint-config/
│   │   ├── base.js
│   │   ├── next.js
│   │   ├── react-internal.js
│   │   └── package.json
│   └── typescript-config/
│       ├── base.json
│       ├── nextjs.json
│       ├── react-library.json
│       └── package.json
├── scripts/                      # ⭐ Scripts de utilidad
│   ├── analyze-and-generate-skills.js
│   ├── enhance-users-skills.js
│   ├── diversify-skill-levels.js
│   ├── add-frontend-base-skills.js
│   ├── add-testing-skills-to-frontend.js
│   ├── fetch-and-enhance-users.js
│   ├── fetch-users.js
│   ├── explore-db.js
│   ├── update-users-skills.js
│   ├── verify-updates.js
│   ├── firebase-admin.json       # Credenciales de admin
│   ├── users-data.json
│   ├── update-log.json
│   └── package.json
├── docs/
│   └── PRD_Smart_Staffing_Full.md  # ⭐ Product Requirements
├── stitch_views/                 # Vistas legacy HTML
│   └── Search/
│       ├── Detail.html
│       ├── RedefineModal.html
│       └── RedefineModalAdd.html
├── package.json                  # Root package
├── pnpm-workspace.yaml
├── turbo.json                    # Turborepo config
├── meta.json
└── README.md
```

### Archivos Clave para IA

**CRÍTICO - Leer siempre**:
1. `apps/web/lib/skillsAgent.ts` - Lógica de extracción de skills
2. `apps/web/types/db-schema.ts` - Schema de datos
3. `apps/web/app/search-match/matching/utils/calculateMatchScore.ts` - Algoritmo de matching
4. `apps/backend/src/AxetClient.js` - Integración con aXet
5. `docs/PRD_Smart_Staffing_Full.md` - Requerimientos completos
6. `scripts/analyze-and-generate-skills.js` - Análisis inteligente de perfiles

**IMPORTANTE - Consultar según contexto**:
- `apps/web/app/search-match/matching/page.tsx` - UI de matching
- `apps/web/app/developer/page.tsx` - UI de perfil
- `apps/web/lib/firebase.ts` - Configuración de BD
- `apps/web/app/feedback/project-evaluation/page.tsx` - Sistema de feedback

---

## 🎨 CONVENCIONES Y PATRONES

### Naming Conventions

#### Skills Normalization
**Formato canónico**: Unicode NFKD → lowercase → espacios a `_` → solo `[a-z0-9_]` → colapsar `_` repetidos

```typescript
// Ejemplos de normalización
"Next.js"          → "nextjs"
"Ruby on Rails"    → "ruby_on_rails"
"C#"              → "c"
"Node.js"         → "nodejs"
"PostgreSQL"      → "postgresql"
"React Native"    → "react_native"
```

#### Component Naming
- **PascalCase** para componentes React: `CandidateCard.tsx`
- **camelCase** para funciones y variables: `calculateMatchScore`
- **kebab-case** para URLs: `/search-match/matching`
- **UPPER_SNAKE_CASE** para constantes: `COLLECTIONS.DEVELOPERS`

#### File Organization
- `page.tsx` - Página de Next.js (App Router)
- `layout.tsx` - Layout que envuelve páginas
- `template.tsx` - Template reutilizable (no persiste estado)
- `_types.ts` - Tipos privados (no se convierten en rutas)
- `_components/` - Componentes privados del módulo
- `components/` - Componentes compartidos

### Patrones de Código

#### Server Components (Default)
```tsx
// app/dashboard/page.tsx
export default function DashboardPage() {
  // Server Component - No hooks, puede hacer queries directas
  return <div>Dashboard</div>;
}
```

#### Client Components (Interactivos)
```tsx
// app/matching/page.tsx
"use client";

import { useState, useEffect } from "react";

export default function MatchingPage() {
  const [candidates, setCandidates] = useState([]);
  // ... lógica interactiva
}
```

#### Firebase Queries Pattern
```typescript
// Patrón de query con error handling
async function fetchData() {
  try {
    const snapshot = await getDocs(collection(db, "developers"));
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
    return [];
  }
}
```

#### Real-time Subscriptions Pattern
```typescript
useEffect(() => {
  const unsubscribe = onSnapshot(
    doc(db, "developers", userId),
    (docSnap) => {
      if (docSnap.exists()) {
        setProfile(docSnap.data());
      }
    },
    (error) => {
      console.error("Subscription error:", error);
    }
  );

  return () => unsubscribe(); // Cleanup
}, [userId]);
```

### Estilos CSS

**Tailwind Utility-First**:
```tsx
<div className="flex items-center gap-4 p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
    Title
  </h2>
</div>
```

**CSS Variables (Custom)**:
```css
/* globals.css */
:root {
  --ntt-blue: #0057b8;
  --ntt-green: #00ab4e;
  --ntt-orange: #ff6b00;
}
```

### TypeScript Patterns

**Strict Type Safety**:
```typescript
// ✅ Bueno - tipos explícitos
interface Skill {
  name: string;
  level: number;
  category: string;
}

function processSkill(skill: Skill): void {
  // ...
}

// ❌ Malo - any
function processSkill(skill: any) {
  // ...
}
```

**Type Guards**:
```typescript
function isEmployee(obj: any): obj is Employee {
  return obj && typeof obj.id === 'string' && typeof obj.name === 'string';
}
```

---

## ⚙️ COMANDOS Y SCRIPTS IMPORTANTES

### Desarrollo

```bash
# Instalar dependencias (root del monorepo)
pnpm install

# Desarrollo - todos los apps
pnpm dev

# Desarrollo - solo web app
pnpm dev --filter=web

# Build - todos los apps
pnpm build

# Build - solo web app
pnpm build --filter=web

# Lint
pnpm lint

# Format con Prettier
pnpm format

# Type checking
pnpm check-types
```

### Scripts de Firebase

```bash
# Ir a directorio de scripts
cd scripts

# Instalar dependencias de scripts
npm install

# Analizar y generar skills para usuarios
node analyze-and-generate-skills.js

# Mejorar skills de usuarios
node enhance-users-skills.js

# Diversificar niveles de skills
node diversify-skill-levels.js

# Agregar skills base de frontend
node add-frontend-base-skills.js

# Fetch y mejorar usuarios desde Firebase
node fetch-and-enhance-users.js

# Explorar base de datos
node explore-db.js

# Actualizar skills de usuarios
node update-users-skills.js

# Verificar actualizaciones
node verify-updates.js
```

### Backend (aXet)

```bash
cd apps/backend

# Iniciar servidor backend
node index.js

# Test de API
node test-api.js
```

### Variables de Entorno Requeridas

**apps/web/.env.local**:
```bash
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

**scripts/firebase-admin.json**:
```json
{
  "type": "service_account",
  "project_id": "your_project_id",
  "private_key_id": "...",
  "private_key": "...",
  "client_email": "...",
  "client_id": "...",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "..."
}
```

---

## 💼 CONTEXTO DE NEGOCIO

### Problema que Resuelve

**Desafíos Actuales en NTT DATA**:

1. **Procesos Manuales y Lentos**:
   - Búsqueda manual de candidatos en bases de datos fragmentadas
   - Dependencia del conocimiento tácito del account manager
   - Tiempo promedio de staffing: 2-3 semanas
   - Alta tasa de rechazos por mismatches

2. **Falta de Transparencia**:
   - Cliente no ve proceso de selección
   - No hay justificación clara del porqué de las recomendaciones
   - Experiencia poco diferenciada vs competidores

3. **Subutilización de Datos**:
   - Feedback de proyectos no se usa para mejorar matching
   - No hay aprendizaje continuo del sistema
   - Insights sobre demanda del mercado se pierden

### Propuesta de Valor

**Para Clientes**:
- ⚡ Reducción de 70% en tiempo de respuesta (2-3 semanas → 2-3 días)
- 🎯 Mayor precisión en matching (85%+ satisfaction rate)
- 👁️ Transparencia completa (razones de selección explicadas por IA)
- 💬 Comunicación natural (chat, no formularios)

**Para NTT DATA**:
- 📊 Insights estratégicos sobre demanda de skills
- 🎓 Identificación de gaps de capacitación
- 💰 Optimización de utilización de talento (target: 85%+)
- 🏆 Diferenciación competitiva

**Para Desarrolladores**:
- 🚀 Mayor visibilidad de oportunidades
- 📈 Feedback estructurado para crecimiento
- 🎮 Gamificación de progreso profesional
- ✨ Perfil enriquecido automáticamente

### Métricas de Éxito (KPIs)

| Métrica | Baseline | Target | Método de Medición |
|---------|----------|--------|-------------------|
| **Time to Match** | 14-21 días | 2-3 días | Timestamp solicitud → timestamp candidatos |
| **Match Accuracy** | 65% | 85%+ | % de candidatos aceptados por cliente |
| **Client Satisfaction** | 7.2/10 | 9.0/10 | NPS post-staffing |
| **Talent Utilization** | 68% | 85% | % de desarrolladores en proyecto activo |
| **Feedback Rate** | 30% | 80% | % de proyectos con feedback completado |

### Roadmap de Implementación

**Fase 1 - MVP (Actual)** ✅:
- ✅ Discovery con Skills Agent
- ✅ Matching básico basado en skills
- ✅ Perfiles de desarrollador
- ✅ Sistema de feedback (en progreso)
- ✅ Integración con Firebase
- ⚠️ Integración con aXet (parcial)

**Fase 2 - AI Enhancement** (Q2 2026):
- 🔄 Embeddings de perfiles y requerimientos
- 🔄 Matching semántico con vector DB (Pinecone/Milvus)
- 🔄 Generación de explicaciones personalizadas por IA
- 🔄 Procesamiento de documentos (SOW, RFP) con Azure Document Intelligence
- 🔄 Feedback learning loop (ajuste de rankings)

**Fase 3 - Automation** (Q3 2026):
- 🔮 Assignment state machine (Draft → Submitted → PreAssigned → Approved → Assigned)
- 🔮 Notificaciones automáticas
- 🔮 Shareable links (acceso sin cuenta)
- 🔮 Analytics dashboard para NTT managers
- 🔮 Integración con Okta SSO

**Fase 4 - Enterprise Scale** (Q4 2026):
- 🔮 Multi-tenant support
- 🔮 API pública para integraciones
- 🔮 Mobile app (React Native)
- 🔮 Advanced analytics (predictive demand)
- 🔮 Continuous learning pipeline

### Usuarios Objetivo

1. **Clientes de NTT DATA**:
   - Directors de Transformación Digital
   - CTOs / VPs of Engineering
   - Project Managers en empresas grandes (Fintech, Healthcare, Retail)
   - Buscan: Talento de calidad, rapidez, transparencia

2. **NTT DATA Staffing Managers**:
   - Delivery Managers
   - Account Managers
   - Recruitment Specialists
   - Buscan: Eficiencia, visibilidad, optimización de recursos

3. **Desarrolladores NTT DATA**:
   - Backend/Frontend/Full-Stack Engineers
   - Architects, Tech Leads
   - Seniority: Junior, Mid, Senior, Staff
   - Buscan: Oportunidades alineadas a sus skills, feedback para crecer

### Diferenciadores Clave

| Característica | Competidores (ej: LinkedIn Talent) | SSX-AI |
|----------------|-------------------------------------|--------|
| **Comprensión de Requerimientos** | Formularios estructurados | Chat natural + documentos |
| **Matching** | Keyword matching | Embeddings semánticos + feedback histórico |
| **Explicabilidad** | Score sin contexto | Rationale personalizado por IA |
| **Aprendizaje** | Estático | Continuous learning con feedback |
| **Experiencia** | Portal genérico | Interfaz moderna, gamificación |
| **Integración** | Standalone | Integrado con aXet (NTT AI Platform) |

---

## 🚀 SIGUIENTE PASOS PARA IA

Cuando uses este documento para dar contexto a una IA para tareas complejas, asegúrate de:

### 1. Contexto Base Siempre
- ✅ Propósito del proyecto (staffing inteligente con IA)
- ✅ Stack principal (Next.js 15 + Firebase + aXet)
- ✅ Arquitectura monorepo (Turborepo)
- ✅ Ubicación de archivos clave

### 2. Contexto Específico según Tarea

**Para tareas de AI/Matching**:
- ✅ Skills Agent prompt completo ([apps/web/lib/skillsAgent.ts](apps/web/lib/skillsAgent.ts))
- ✅ Sistema de puntuación (100 puntos, relaciones jerárquicas/alternativas)
- ✅ Algoritmo de matching ([calculateMatchScore.ts](apps/web/app/search-match/matching/utils/calculateMatchScore.ts))
- ✅ Normalización de skills

**Para tareas de Frontend/UI**:
- ✅ Next.js 15 App Router patterns
- ✅ Server Components vs Client Components
- ✅ Tailwind CSS conventions
- ✅ Component structure (`_components/` para privados)

**Para tareas de Backend/Data**:
- ✅ Firebase Firestore schema ([db-schema.ts](apps/web/types/db-schema.ts))
- ✅ Colecciones y subcolecciones
- ✅ Patrones de queries y subscriptions
- ✅ aXet integration ([AxetClient.js](apps/backend/src/AxetClient.js))

**Para tareas de Scripts/Automation**:
- ✅ Scripts de análisis en `/scripts`
- ✅ Firebase Admin SDK patterns
- ✅ Normalización y enriquecimiento de datos

### 3. Restricciones y Reglas Críticas

- ⚠️ **NUNCA** usar modalidad de trabajo (remoto/presencial) como skill
- ⚠️ **SIEMPRE** normalizar skills según estándar (Unicode NFKD → lowercase → `_`)
- ⚠️ **SIEMPRE** validar que importance_score sume ~100 en Skills Agent
- ⚠️ Skills jerárquicas deben tener 50-70% del score del principal
- ⚠️ Skills alternativas deben tener 1-3 puntos máximo
- ⚠️ Category NO puede ser "other" (solo `name: "other"` cuando `agnostic: true`)
- ⚠️ Preguntas deben ser cerradas, NO abiertas (sin "Otro (especificar)")

### 4. Patrones de Desarrollo

**Crear nuevo componente**:
```bash
# 1. Ubicación correcta
apps/web/app/[module]/_components/NuevoComponente.tsx

# 2. Estructura
"use client"; // Solo si necesita interactividad

import { useState } from "react";

export function NuevoComponente() {
  return (
    <div className="...">
      {/* Contenido */}
    </div>
  );
}
```

**Crear nueva página**:
```bash
# 1. Ubicación
apps/web/app/[route]/page.tsx

# 2. Metadata (opcional)
export const metadata = {
  title: "Título",
  description: "Descripción"
};

# 3. Componente
export default function MiPagina() {
  return <div>Contenido</div>;
}
```

**Query a Firebase**:
```typescript
// 1. Import
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

// 2. Query
const q = query(
  collection(db, "coleccion"),
  where("campo", "==", "valor")
);
const snapshot = await getDocs(q);
const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
```

---

## 📚 RECURSOS ADICIONALES

### Documentación Interna
- [PRD Completo](docs/PRD_Smart_Staffing_Full.md) - 1094 líneas de requerimientos detallados
- [Feedback Navigation](apps/web/app/feedback/NAVIGATION.md) - Guía de navegación del sistema de feedback
- [Feedback README](apps/web/app/feedback/README.md) - Descripción del módulo de feedback

### Documentación Externa
- [Next.js 15 Docs](https://nextjs.org/docs) - Framework principal
- [Firebase Firestore](https://firebase.google.com/docs/firestore) - Base de datos
- [Turborepo](https://turbo.build/repo/docs) - Monorepo tooling
- [Tailwind CSS](https://tailwindcss.com/docs) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animaciones

### Recursos de IA
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference) - LLM principal
- [Prompt Engineering Guide](https://www.promptingguide.ai/) - Best practices de prompts

---

## 🎓 GLOSARIO DE TÉRMINOS

| Término | Definición |
|---------|-----------|
| **Skills Agent** | Agente de IA especializado en extraer y normalizar skills de requerimientos |
| **Importance Score** | Puntaje de 0-100 que representa el peso relativo de una skill (suma total ~100) |
| **Target Level** | Nivel esperado de proficiency en una skill (1-5 scale) |
| **Match Score** | Porcentaje de coincidencia entre perfil de candidato y requerimiento (0-100%) |
| **Hierarchical Skills** | Skills con relación jerárquica (ej: TypeScript → JavaScript) |
| **Alternative Skills** | Skills competidoras que resuelven el mismo problema (ej: React vs Vue) |
| **Agnostic Skill** | Skill sin proveedor específico (ej: "database" sin especificar PostgreSQL/MySQL) |
| **aXet** | Plataforma de IA de NTT DATA (acceso vía Okta Device Code) |
| **Device Code Flow** | Método de autenticación OAuth2 para dispositivos sin navegador |
| **Firestore** | Base de datos NoSQL de Firebase, orientada a documentos |
| **Turborepo** | Sistema de build para monorepos con caching inteligente |
| **App Router** | Sistema de routing de Next.js 15 basado en file-system |
| **Server Component** | Componente React que se ejecuta solo en servidor (default en Next.js 15) |
| **Client Component** | Componente React que se ejecuta en cliente (requiere `"use client"`) |

---

**Documento creado para**: Facilitar el contexto completo del proyecto a sistemas de IA avanzados
**Última actualización**: Febrero 2026
**Mantenedor**: Equipo Smart Staffing Experience

