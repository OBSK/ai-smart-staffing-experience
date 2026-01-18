# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Smart Staffing AI Experience (SSX-AI)

---

**Document Version:** 1.0
**Date:** January 12, 2026
**Status:** Draft
**Product Owner:** NTT DATA
**Prepared For:** Hackathon - Projects & Services

---

## TABLE OF CONTENTS

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Product Vision & Strategy](#3-product-vision--strategy)
4. [Target Users & Personas](#4-target-users--personas)
5. [Functional Requirements](#5-functional-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Data Model & Architecture](#7-data-model--architecture)
8. [User Flows & Journeys](#8-user-flows--journeys)
9. [Integration Requirements](#9-integration-requirements)
10. [Security & Compliance](#10-security--compliance)
11. [KPIs & Success Metrics](#11-kpis--success-metrics)
12. [Roadmap & Phasing](#12-roadmap--phasing)
13. [Risk Assessment](#13-risk-assessment)

---

## 1. EXECUTIVE SUMMARY

### 1.1 Overview
**Smart Staffing AI Experience (SSX-AI)** es una plataforma de IA generativa diseñada para revolucionar el proceso de asignación de talento a proyectos y servicios de NTT DATA. La plataforma utiliza inteligencia artificial para entender automáticamente los requerimientos de los clientes, recomendar perfiles óptimos y gestionar el ciclo de vida completo del staffing de manera inteligente y eficiente.

### 1.2 Value Proposition
- **Para Clientes:** Experiencia moderna, transparente y ágil en la contratación de servicios profesionales
- **Para NTT DATA:** Optimización del uso del talento, insights estratégicos sobre demanda y diferenciación competitiva
- **Para Desarrolladores:** Mayor visibilidad de oportunidades y feedback continuo para mejora profesional

### 1.3 Core Innovation
SSX-AI transforma el staffing manual en un servicio inteligente mediante:
- Comprensión natural de requerimientos (chat + documentos)
- Matching basado en embeddings y feedback histórico
- Generación de explicaciones personalizadas por IA
- Flujo end-to-end gestionado desde una plataforma unificada

---

## 2. PROBLEM STATEMENT

### 2.1 Current Challenges

#### Proyectos y Servicios
| Challenge | Impact | Frequency |
|-----------|--------|-----------|
| Dificultad para encontrar rápidamente el talento ideal para cada proyecto | Alta | Diaria |
| Procesos de staffing manuales y reactivos | Media | Semanal |
| Subutilización del feedback de proyectos anteriores | Alta | Continua |
| Escasa visibilidad sobre qué perfiles demandan más los clientes | Media | Mensual |
| Experiencia del cliente poco diferenciada en la contratación | Alta | Cada solicitud |
| Dependencia de conocimiento tácito del account manager | Alta | Critica |

### 2.2 Root Causes
1. **Fragmentación de información:** Talento, feedback y requerimientos están en sistemas desconectados
2. **Procesos manuales:** Matching basado en búsqueda manual y criterios subjetivos
3. **Ausencia de inteligencia:** No hay análisis semántico ni aprendizaje continuo
4. **Falta de transparencia:** Cliente no tiene visibilidad del matching ni del porqué de las asignaciones

## 4. TARGET USERS & PERSONAS

### 4.1 User Roles Matrix

| Role | Primary Actions | Priority | Auth Required |
|------|----------------|----------|----------------|
| **Cliente** | Describir requerimientos, revisar candidatos, solicitar asignaciones, dar feedback | High | SSO o Link sin cuenta |
| **NTT DATA Staffing Manager** | Crear proyectos, configurar búsquedas, generar links, aprobar asignaciones, monitorear | High | SSO |
| **Desarrollador** | Editar perfil, agregar evidencias, ver estado de asignación | Medium | SSO |

### 4.2 Persona Details

#### Persona 1: Cliente - María González
- **Rol:** Director de Transformación Digital en Banco Corporativo
- **Objetivos:** Contratar talento de calidad rápidamente, reducir time-to-market de proyectos
- **Pain Points:** Demora en recibir propuestas, incertidumbre sobre calidad del talento, falta de transparencia
- **Comportamiento:** Prefiere comunicación digital, valora datos y transparencia

#### Persona 2: NTT Staffing Manager - Carlos Rodríguez
- **Rol:** Delivery Manager en NTT DATA Financial Services
- **Objetivos:** Optimizar asignación de talento, maximizar utilización, reducir rechazos
- **Pain Points:** Sobrecarga de solicitudes, dificultad para encontrar el perfil exacto, pérdida de tiempo en matching manual
- **Comportamiento:** Data-driven, busca eficiencia y visibilidad

#### Persona 3: Desarrollador - Ana Martínez
- **Rol:** Senior Backend Developer
- **Objetivos:** Acceder a proyectos interesantes, recibir feedback constructivo, crecer profesionalmente
- **Pain Points:** Perfiles incompletos, falta de visibilidad de oportunidades, feedback no estructurado
- **Comportamiento:** Activa en plataformas profesionales, busca desarrollo continuo

---

## 5. FUNCTIONAL REQUIREMENTS

### 5.1 EPIC: Discovery & Requirements Management

#### FR-1.1: Project Creation (NTT User)
| ID       | Requirement                   | Description                                                                    | Priority | Acceptance Criteria                           |
| -------- | ----------------------------- | ------------------------------------------------------------------------------ | -------- | --------------------------------------------- |
| FR-1.1.1 | Crear nuevo proyecto          | NTT user puede crear un proyecto con nombre, cliente, fechas, tipo de servicio | P0       | Proyecto creado exitosamente en < 30 segundos |
| FR-1.1.2 | Definir requerimiento inicial | NTT user puede definir requerimiento en lenguaje natural o adjuntar documentos | P0       | Soporta texto libre + upload PDF/DOCX         |
| FR-1.1.3 | Asignar estado inicial        | Proyecto se crea en estado "Draft"                                             | P1       | Estado visible y modificable                  |

#### FR-1.2: Requirement Input (Client)
| ID | Requirement | Description | Priority | Acceptance Criteria |
|----|-------------|-------------|----------|---------------------|
| FR-1.2.1 | Chat de requerimientos | Cliente describe necesidad en chat con lenguaje natural | P0 | Soporta español + inglés, procesamiento < 5 segundos |
| FR-1.2.2 | Upload de documentos | Cliente adjunta documentos E2E, SOW, RFP | P0 | Max 10MB por archivo, soporta PDF/DOCX/TXT |
| FR-1.2.3 | Edición de requerimiento | Cliente puede editar requerimiento antes de análisis | P1 | Cambios persisten y disparan re-análisis |

#### FR-1.3: Document Intelligence (AI)
| ID | Requirement | Description | Priority | Acceptance Criteria |
|----|-------------|-------------|----------|---------------------|
| FR-1.3.1 | Extracción de texto | Sistema extrae texto de documentos subidos | P0 | OCR + parsing de estructura doc |
| FR-1.3.2 | Extracción de entidades | Sistema identifica skills, seniority, dominio, stack tecnológico | P0 | Precisión > 85% en identificación |
| FR-1.3.3 | Generación de resumen | IA genera resumen estructurado del requerimiento | P1 | Resumen incluye: skills, duración, seniority, idiomas, ubicación |

---

### 5.2 EPIC: AI-Powered Talent Matching

#### FR-2.1: Candidate Generation
| ID | Requirement | Description | Priority | Acceptance Criteria |
|----|-------------|-------------|----------|---------------------|
| FR-2.1.1 | Generar candidatos | Sistema genera lista de 5-10 candidatos ordenados por match score | P0 | Tiempo de respuesta < 10 segundos |
| FR-2.1.2 | Calcular match score | Score considera: skills, experiencia, feedback, disponibilidad, seniority | P0 | Score 0-100, visible al cliente |
| FR-2.1.3 | Filtrado por restricciones | Excluye candidatos no disponibles, en proyecto, seniority inadecuado | P0 | Filtros configurables por NTT |

#### FR-2.2: AI Explanations
| ID | Requirement | Description | Priority | Acceptance Criteria |
|----|-------------|-------------|----------|---------------------|
| FR-2.2.1 | Generar rationale personalizado | IA explica por qué cada candidato es ideal para el proyecto | P0 | Rationale específico por candidato + contexto proyecto |
| FR-2.2.2 | Identificar fortalezas | IA destaca fortalezas de cada candidato para el proyecto | P1 | 3-5 bullets por candidato |
| FR-2.2.3 | Identificar riesgos | IA advierte riesgos potenciales (e.g., falta de experiencia en dominio) | P1 | Riesgos mitigables con plan de ramp-up |
| FR-2.2.4 | Generar plan de ramp-up | Para candidatos con riesgos, IA sugiere plan de onboarding | P2 | Plan incluye: capacitación, mentoring, timeline |

#### FR-2.3: Feedback-Driven Learning
| ID | Requirement | Description | Priority | Acceptance Criteria |
|----|-------------|-------------|----------|---------------------|
| FR-2.3.1 | Actualizar ranking con feedback | Ranking de candidatos se ajusta basado en feedback histórico | P0 | Feedback positivo incrementa score, negativo reduce |
| FR-2.3.2 | Aprendizaje de patrones | Sistema aprende patrones de preferencias por cliente/proyecto | P1 | Mejora progresiva de recomendaciones |
| FR-2.3.3 | Ajuste de pesos de matching | Pesos de factores de matching son ajustables | P2 | Configuración por tipo de servicio/cliente |

---

### 5.3 EPIC: Assignment Management

#### FR-3.1: Assignment Request
| ID | Requirement | Description | Priority | Acceptance Criteria |
|----|-------------|-------------|----------|---------------------|
| FR-3.1.1 | Solicitar asignación | Cliente solicita asignación de candidato específico | P0 | Estado cambia a "PreAssigned" |
| FR-3.1.2 | Estado PreAssigned | Candidato pasa a estado PreAssigned (bloque temporal) | P0 | Bloqueo de 48 horas para negociación |
| FR-3.1.3 | Notificación a NTT | NTT recibe notificación inmediata de solicitud | P0 | Email + notificación en plataforma |

#### FR-3.2: Assignment Approval (NTT)
| ID | Requirement | Description | Priority | Acceptance Criteria |
|----|-------------|-------------|----------|---------------------|
| FR-3.2.1 | Revisar solicitud | NTT revisa detalles de solicitud, candidato y restricciones | P0 | Vista completa de contexto |
| FR-3.2.2 | Aprobar asignación | NTT aprueba solicitud si se cumplen requisitos | P0 | Estado cambia a "Approved" |
| FR-3.2.3 | Rechazar asignación | NTT rechaza con razón específica | P0 | Cliente recibe razón + alternativas |
| FR-3.2.4 | Asignar oficialmente | Después de aprobación, NTT confirma kickoff y estado final | P0 | Estado cambia a "Assigned" |

#### FR-3.3: Assignment States
```
Draft → Submitted (cliente solicita) → PreAssigned (sistema bloquea)
→ Approved (NTT aprueba) → Assigned (kickoff confirmado)
→ InService (inicio servicio) → Closed (cierre + feedback)
```

---

### 5.4 EPIC: Profile & Evidence Management

#### FR-4.1: Developer Profile
| ID       | Requirement          | Description                                                          | Priority | Acceptance Criteria               |
| -------- | -------------------- | -------------------------------------------------------------------- | -------- | --------------------------------- |
| FR-4.1.1 | Editar perfil básico | Desarrollador edita: título, seniority, ubicación, idiomas           | P0       | Validación de datos obligatorios  |
| FR-4.1.2 | Gestionar skills     | Desarrollador agrega/edita skills con nivel (1-5) y años experiencia | P0       | Taxonomía de skills estandarizada |
| FR-4.1.3 | Agregar experiencia  | Desarrollador agrega proyectos con: nombre, rol, logros, dominio     | P0       | Soporte para múltiples proyectos  |

#### FR-4.2: Evidence Addition
| ID       | Requirement                           | Description                                                           | Priority | Acceptance Criteria                                |
| -------- | ------------------------------------- | --------------------------------------------------------------------- | -------- | -------------------------------------------------- |
| FR-4.2.1 | Agregar evidencia en lenguaje natural | Desarrollador describe experiencia reciente (tickets, proyectos)      | P0       | Procesamiento de texto para extracción de contexto |
| FR-4.2.2 | Adjuntar Jira tickets                 | Desarrollador adjunta tickets de Jira como evidencia                  | P1       | Parsing de estructura de ticket                    |
| FR-4.2.3 | Complementar con contexto             | Evidencias se complementan con contexto del requerimiento del cliente | P2       | Mejora detalle de lo trabajado                     |

---

### 5.5 EPIC: Feedback & Analytics

#### FR-5.1: Feedback Collection
| ID | Requirement | Description | Priority | Acceptance Criteria |
|----|-------------|-------------|----------|---------------------|
| FR-5.1.1 | Feedback mid-project | Cliente puede dar feedback durante el servicio | P1 | Rating 1-5 + comentarios específicos |
| FR-5.1.2 | Feedback al cierre | Feedback obligatorio al cierre del proyecto | P0 | Rating + comentario + área de mejora |
| FR-5.1.3 | Feedback sin cuenta | Cliente puede dar feedback vía link sin autenticación | P1 | Link único con expiración configurable |

#### FR-5.2: Analytics & Insights
| ID | Requirement | Description | Priority | Acceptance Criteria |
|----|-------------|-------------|----------|---------------------|
| FR-5.2.1 | Dashboard de demandas | NTT ve skills más demandados, clientes frecuentes, tipos de proyecto | P1 | Filtros por período, cliente, servicio |
| FR-5.2.2 | Dashboard de talento | NTT ve disponibilidad, skills por seniority, top performers | P1 | Alertas de talento en riesgo |
| FR-5.2.3 | Analytics de calidad | Métricas de satisfacción cliente, tasa de aceptación, feedback | P1 | Comparativas por período y cliente |

---

### 5.6 EPIC: Shareable Links (No-Account Access)

#### FR-6.1: Link Generation
| ID | Requirement | Description | Priority | Acceptance Criteria |
|----|-------------|-------------|----------|---------------------|
| FR-6.1.1 | Generar link de búsqueda | NTT genera link único para que cliente busque sin cuenta | P0 | Token único con expiración (default 7 días) |
| FR-6.1.2 | Generar link de feedback | NTT genera link único para feedback sin cuenta | P1 | Token único con expiración configurable |
| FR-6.1.3 | Configurar expiración | NTT puede configurar expiración de links (1-30 días) | P2 | Configuración por tipo de link |

#### FR-6.2: Link Access
| ID | Requirement | Description | Priority | Acceptance Criteria |
|----|-------------|-------------|----------|---------------------|
| FR-6.2.1 | Acceso sin autenticación | Cliente accede vía link sin crear cuenta | P0 | Flujo simplificado de 2 pasos |
| FR-6.2.2 | Validación de token | Sistema valida token y expiración antes de mostrar contenido | P0 | Error claro si token expirado |
| FR-6.2.3 | Persistencia de sesión | Sesión temporal sin guardar credenciales | P1 | Expira al cerrar navegador |
Saquen a yeferson
---

## 6. NON-FUNCTIONAL REQUIREMENTS

### 6.1 Performance
| Metric | Requirement | Target |
|--------|-------------|--------|
| Tiempo de respuesta (generación de candidatos) | P95 < 10 segundos | 8s |
| Tiempo de respuesta (análisis de documento) | P95 < 15 segundos | 12s |
| Tiempo de carga de página (Next.js) | P95 < 2 segundos | 1.5s |
| Uptime | SLA de disponibilidad | 99.5% mensual |
| Throughput | Solicitudes concurrentes | 1000 usuarios simultáneos |

### 6.2 Scalability (Turborepo + Next.js Architecture)

| Component | Deployment | Horizontal Scaling | Vertical Scaling |
|-----------|------------|-------------------|-----------------|
| **apps/web (Next.js)** | Vercel / Serverless | Auto-scaling (edge functions) | Auto (Vercel) |
| **apps/ai (Fastify)** | Docker + K8s / AWS Fargate | HPA (2-20 pods) | - |
| **apps/worker (BullMQ)** | Docker + K8s / AWS Fargate | HPA (2-10 pods) | - |
| **packages/db (PostgreSQL)** | RDS / Azure Database | Read replicas | R6i.8xlarge / memory-optimized |
| **Vector DB** | Pinecone Cloud / Milvus | Auto-scaling | R6id.16xlarge / storage-optimized |
| **Redis (Cache + Queue)** | Elasticache / Azure Cache | Cluster mode | R6g.12xlarge |

**Turborepo Build/Dev Strategy:**

| Environment | Build Strategy | Remote Caching | Parallel Execution |
|-------------|----------------|----------------|-------------------|
| Local Development | Incremental | Turborepo Remote Cache (Vercel) | Yes |
| CI/CD | Incremental | Turborepo Remote Cache | Yes |
| Production | Full (monorepo) | Pre-built artifacts | Yes |

**Deployment Strategy:**

| App | Platform | Deployment | Rollout Strategy |
|-----|----------|------------|-------------------|
| apps/web | Vercel | Serverless (Edge + Node) | Canary (5% → 50% → 100%) |
| apps/ai | AWS EKS / Azure AKS | Docker container | Blue-Green |
| apps/worker | AWS EKS / Azure AKS | Docker container | Rolling update (max surge 25%) |

### 6.3 Security
| Requirement | Implementation |
|-------------|----------------|
| Autenticación | NextAuth.js v5 + Azure AD / Okta |
| Autorización | RBAC (Role-Based Access Control) + ABAC en packages/auth |
| Cifrado | AES-256 en reposo, TLS 1.3 en tránsito |
| PII Protection | Minimización de datos, retención configurable |
| Audit Log | Todas las acciones logueadas con timestamp y usuario |
| Rate Limiting | 100 req/min por usuario, 1000 req/min por IP (Next.js middleware) |
| Zod Validation | Validación en edge para todos los inputs API |

### 6.4 Reliability
| Metric | Target |
|--------|--------|
| Error Rate | < 0.1% |
| Recovery Time | MTTR < 15 minutos |
| Data Loss | RPO < 5 minutos, RTO < 1 hora |
| Backup | Diario con retención de 30 días (Prisma + pg_dump) |

### 6.5 Usability
| Requirement           | Specification                                           |
| --------------------- | ------------------------------------------------------- |
| WCAG Compliance       | Nivel AA                                                |
| Mobile Responsiveness | Compatible con iOS 14+, Android 10+                     |
| Browser Support       | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+           |
| Language              | Español (primary), Inglés (secondary)                   |
| Accessibility         | Keyboard navigation, ARIA labels, screen reader support |

---

## 7. DATA MODEL & ARCHITECTURE

### 7.1 Core Entities

```
User
├── ClientUser
├── NTTUser
└── DeveloperUser

Project
├── Requirement
│   ├── Document
│   └── CandidateProfile[]
│       └── DeveloperProfile
│           ├── Skill[]
│           ├── Experience[]
│           └── Feedback[]
└── AssignmentRequest

ShareableLink
```

### 7.2 Key Relationships

| Entity | Relationship | Cardinality |
|--------|-------------|-------------|
| Project → Requirement | Has | 1..N |
| Requirement → Document | Contains | 0..N |
| Requirement → CandidateProfile | Generates | 1..N |
| CandidateProfile → DeveloperProfile | References | 1:1 |
| DeveloperProfile → Skill | Has | 1..N |
| DeveloperProfile → Experience | Has | 1..N |
| AssignmentRequest → DeveloperProfile | Assigns | 1:1 |
| NTTUser → ShareableLink | Creates | 1..N |

### 7.3 Technical Stack

| Layer | Technology | Justification |
|-------|------------|---------------|
| **Monorepo** | Turborepo | Efficient builds, caching, shared packages |
| **Web App** | Next.js 15 (App Router) + TypeScript | SSR, API Routes, Server Actions, modern DX |
| **UI Library** | Shadcn/ui / Tailwind CSS | Customizable, accessible, modern aesthetics |
| **State Management** | React Server Components + Zustand (client) | Server-first state, optimized data fetching |
| **AI Service** | Node.js + Fastify (or Express) | Scalable microservice, low latency |
| **Worker** | BullMQ / Cloud Tasks | Async job processing for heavy operations |
| **ORM** | Prisma | Type-safe database access, migrations, seed |
| **Database** | PostgreSQL 15 | ACID compliance, JSONB support |
| **Vector DB** | Pinecone / Milvus | High-performance similarity search, embeddings |
| **Auth** | NextAuth.js (Auth.js) v5 + Azure AD/Okta | SSO standard, Next.js integration |
| **AI/ML** | OpenAI GPT-4o Enterprise + aXet | State-of-the-art LLM, enterprise security |
| **Document Processing** | Azure Document Intelligence / AWS Textract | OCR + structure extraction |
| **Cache** | Redis | Session cache, rate limiting, BullMQ queues |
| **Storage** | Azure Blob Storage / S3 | Scalable object storage |
| **Search** | Elasticsearch / PostgreSQL Full-Text Search | Full-text search, aggregations |
| **Validation** | Zod | Runtime type validation, schema contracts |
| **Monitoring** | Datadog / New Relic | APM, logging, alerting |
| **CI/CD** | GitHub Actions | Automated deployment pipelines |
| **Infrastructure** | Vercel / AWS / Azure | Serverless deployment, enterprise cloud provider |

### 7.4 Monorepo Structure

```
ssx-ai/
  apps/
    web/                            # Next.js 15 (UI + API Routes/BFF + Auth)
    ai/                             # AI Service (Fastify/Express) - separable
    worker/                         # Async Jobs (BullMQ)
  packages/
    domain/                         # Core clean: entities + use cases + state machine
    db/                             # Prisma + migrations + seed
    contracts/                      # DTOs + Zod schemas + events
    auth/                           # RBAC/ABAC + policy helpers
    observability/                  # Logger, tracing, metrics
    prompts/                        # Versioned AI prompts
    ui/                             # Shared UI components (optional)
  infra/
  docs/
  package.json
  turbo.json
  .env.example
```

### 7.5 Application Architecture

#### apps/web (Next.js) — Web + BFF (Backend-for-Frontend)

```
apps/web/
  app/
    (public)/                       # Landing, marketing pages
    (auth)/login/                   # Auth pages
    (app)/                          # Main authenticated app
      dashboard/
      projects/
      requirements/
      candidates/
      assignments/
      profiles/
      feedback/
      analytics/
    api/                            # Route Handlers (BFF layer)
      auth/
      projects/
      requirements/
        [id]/
          analyze/route.ts
          candidates/route.ts
      assignment-requests/
        [id]/
          approve/route.ts
          reject/route.ts
      developer-profiles/
        [id]/
          evidences/route.ts
      feedback/
      analytics/
  src/
    features/                        # Feature-based organization
      projects/
      requirements/
      matching/
      assignments/
      profiles/
      feedback/
      analytics/
    shared/
      components/                    # Reusable UI components
      hooks/                        # Custom React hooks
      lib/                          # Utilities, helpers
      config/                       # Configuration
      types/                        # Shared TypeScript types
    middleware.ts                   # Auth + multi-tenant + logging
  next.config.ts
  tailwind.config.ts
```

#### apps/ai (AI Service — separable microservice)

```
apps/ai/
  src/
    api/
      routes/
        analyze-requirement.ts
        generate-candidates.ts
        explain-candidate.ts
        ingest-document.ts
    pipelines/
      ingest/
      embed/
      retrieve/
      rank/
      generate/
    providers/
      llm/                          # OpenAI, aXet integration
      embeddings/                   # Embedding provider
      vector_db/                    # Vector DB client
    guardrails/                     # AI safety, output validation
    prompts/                        # Prompt templates
  Dockerfile
```

#### apps/worker (Async Jobs)

```
apps/worker/
  src/
    queues/                         # BullMQ queues
    jobs/
      ingest_document.job.ts
      build_embeddings.job.ts
      notifications.job.ts
      feedback_learning.job.ts
      analytics_aggregation.job.ts
  Dockerfile
```

#### packages/ (Shared Core)

```
packages/
  domain/                          # ★ Most important: business logic
    src/
      entities/
        Project.ts
        Requirement.ts
        DeveloperProfile.ts
        AssignmentRequest.ts
        Feedback.ts
      services/
        MatchingPolicy.ts
        AssignmentStateMachine.ts
      use-cases/
        CreateProject.ts
        CreateRequirement.ts
        AnalyzeRequirement.ts
        GenerateCandidates.ts
        RequestAssignment.ts
        ApproveAssignment.ts
        RejectAssignment.ts
        SubmitFeedback.ts
      ports/                         # Interfaces/Ports
        CandidateGenerator.port.ts
        Notification.port.ts
        AuditLog.port.ts
        ProfileRepo.port.ts
        ProjectRepo.port.ts

  db/
    prisma/
      schema.prisma
      migrations/
    src/
      client.ts

  contracts/
    src/
      schemas/                       # Zod schemas for validation
        project.schema.ts
        requirement.schema.ts
        candidate.schema.ts
        assignment.schema.ts
        feedback.schema.ts
      events/
        assignment-requested.event.ts
        assignment-approved.event.ts

  auth/
    src/
      rbac.ts                       # Role-based access control
      abac.ts                       # Attribute-based access control
      policies.ts                    # Authorization policies

  observability/
    src/
      logger.ts
      metrics.ts
      tracing.ts

  prompts/
    src/
      analyze-requirement.prompt.ts
      generate-candidates.prompt.ts
      explain-candidate.prompt.ts
```

### 7.6 AI Architecture Components (Monorepo View)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         TURBOREPO MONOREPO                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                    apps/web (Next.js)                            │  │
│  │                    ─────────────────────                          │  │
│  │  ┌────────────────┐        ┌──────────────────┐                │  │
│  │  │  App Router    │        │  Route Handlers │                │  │
│  │  │  (SSR/ISR)     │◄──────►│  (API BFF)       │                │  │
│  │  └────────────────┘        └────────┬─────────┘                │  │
│  │  Server Components                │                             │  │
│  │  Server Actions                   │                             │  │
│  │  Edge Middleware (Auth)          │                             │  │
│  └───────────────────────────────────┼─────────────────────────────┘  │
│                                         │                               │
│                    ┌────────────────────▼─────────────────────┐     │
│                    │         packages/domain (use-cases)       │     │
│                    │  ┌──────────────────────────────────────┐ │     │
│                    │  │  AnalyzeRequirement()                │ │     │
│                    │  │  GenerateCandidates()                │ │     │
│                    │  │  ExplainCandidate()                 │ │     │
│                    │  └──────────────────────────────────────┘ │     │
│                    └────────────────────┬─────────────────────┘     │
│                                         │                               │
└────────────────────────────────────────┼───────────────────────────────┘
                                          │
                     ┌────────────────────▼─────────────────────┐
                     │     apps/ai (Fastify Service)            │
                     │     ─────────────────────────              │
                     │  ┌────────────────────────────────────┐  │
                     │  │  Pipelines:                          │  │
                     │  │  • Ingest Document                   │  │
                     │  │  • Build Embeddings                 │  │
                     │  │  • Retrieve & Rank Candidates        │  │
                     │  │  • Generate AI Explanation           │  │
                     │  └────────────────────────────────────┘  │
                     └────────┬───────────────────────────┬───────┘
                              │                           │
    ┌─────────────────────────▼────────┐     ┌──────────▼─────────────┐
    │  packages/prompts (versioned)    │     │  External Providers    │
    │  ┌──────────────────────────────┐ │     │  ┌──────────────────┐  │
    │  │  analyze-requirement.prompt │ │     │  │  OpenAI GPT-4o  │  │
    │  │  generate-candidates.prompt │ │     │  │  aXet           │  │
    │  │  explain-candidate.prompt    │ │     │  └──────────────────┘  │
    │  └──────────────────────────────┘ │     │  ┌──────────────────┐  │
    └───────────────────────────────────┘     │  │  Pinecone/Milvus│  │
                                            │  │  (Vector Store)  │  │
    ┌─────────────────────────────────────┐ │  └──────────────────┘  │
    │  packages/db (Prisma)               │ └───────────────────────────┘
    │  ┌──────────────────────────────┐  │
    │  │  PostgreSQL (Primary DB)     │  │
    │  └──────────────────────────────┘  │
    └─────────────────────────────────────┘

                    ┌─────────────────────────────────┐
                    │    apps/worker (BullMQ)        │
                    │    ─────────────────────────     │
                    │  Async Jobs:                    │
                    │  • ingest_document.job.ts      │
                    │  • build_embeddings.job.ts     │
                    │  • notifications.job.ts         │
                    │  • feedback_learning.job.ts     │
                    │  • analytics_aggregation.job.ts │
                    └─────────────────────────────────┘
```

### 7.7 API Routes Structure (Next.js Route Handlers)

```
apps/web/app/api/
  ├─ auth/
  │   └─ [...nextauth]/
  │       └─ route.ts
  │
  ├─ projects/
  │   ├─ route.ts                    # GET list, POST create
  │   └─ [id]/
  │       ├─ route.ts                # GET, PATCH, DELETE
  │       └─ requirements/
  │           └─ route.ts
  │
  ├─ requirements/
  │   ├─ [id]/
  │   │   ├─ route.ts                # GET, PATCH
  │   │   ├─ analyze/
  │   │   │   └─ route.ts            # POST: trigger AI analysis
  │   │   └─ candidates/
  │   │       └─ route.ts            # POST: generate candidates
  │   └─ documents/
  │       └─ route.ts                # POST: upload document
  │
  ├─ assignment-requests/
  │   ├─ route.ts                    # GET list, POST create
  │   └─ [id]/
  │       ├─ route.ts                # GET, PATCH
  │       ├─ approve/
  │       │   └─ route.ts            # POST: NTT approval
  │       └─ reject/
  │           └─ route.ts            # POST: NTT rejection
  │
  ├─ developer-profiles/
  │   ├─ route.ts                    # GET list (filtered by role)
  │   └─ [id]/
  │       ├─ route.ts                # GET, PATCH
  │       └─ evidences/
  │           └─ route.ts            # POST: add evidence
  │
  ├─ feedback/
  │   ├─ route.ts                    # GET list, POST create
  │   └─ [id]/
  │       └─ route.ts                # GET, PATCH
  │
  ├─ shareable-links/
  │   ├─ route.ts                    # POST: generate link
  │   └─ [token]/
  │       └─ route.ts                # GET: access via link
  │
  └─ analytics/
      ├─ summary/
      │   └─ route.ts                # GET: demand/talent/quality metrics
      └─ export/
          └─ route.ts                # GET: CSV export
```

### 7.8 Next.js Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| **App Router over Pages Router** | Modern React patterns, Server Components, nested routes, improved performance |
| **Server Components for read screens** | Reduced bundle size, direct DB access, better SEO |
| **Route Handlers for API** | Unified codebase, easy development, built-in validation |
| **Server Actions for forms** | Simplified mutation code, progressive enhancement |
| **Edge Middleware for auth** | Fast redirects, multi-tenant support, no cold start latency |
| **Zod for edge validation** | Runtime type safety, shared schemas with API, no runtime overhead |
| **Background jobs for heavy work** | Non-blocking UX, better UX, scalable processing |
| **packages/domain for business logic** | Clean architecture, testable, reusable, framework-agnostic |
| **Prisma for DB** | Type-safe, migrations, seed data, excellent DX |
| **Turborepo for monorepo** | Efficient builds, shared caching, package sharing, CI/CD friendly |

---

## 8. USER FLOWS & JOURNEYS

### 8.1 Flow 1: Cliente con Cuenta (End-to-End)

```
1. Cliente inicia sesión (SSO)
   ↓
2. Crea/Selecciona proyecto existente
   ↓
3. Describe requerimiento (chat) o adjunta documento
   ↓
4. [AI] Analiza requerimiento y extrae entidades
   ↓
5. [AI] Genera lista de candidatos con match score
   ↓
6. Cliente revisa perfiles + explicaciones IA
   ↓
7. Cliente selecciona candidato ideal
   ↓
8. Solicita asignación
   ↓
9. Estado → PreAssigned (bloqueo 48h)
   ↓
10. NTT recibe notificación y aprueba/rechaza
    ↓
11a. Aprobado → Assigned → Kickoff
11b. Rechazado → Cliente recibe alternativas
    ↓
12. Servicio en ejecución
    ↓
13. Cliente da feedback (mid + close)
    ↓
14. [AI] Actualiza ranking basado en feedback
    ↓
15. Proyecto cerrado
```

### 8.2 Flow 2: Cliente sin Cuenta (Shareable Link)

```
1. NTT genera link de búsqueda (token único)
   ↓
2. NTT comparte link con cliente (email/WhatsApp)
   ↓
3. Cliente accede vía link
   ↓
4. Sistema valida token y expiración
   ↓
   └──> Invalido: Error + contacto NTT
   ↓
5. Válido: Cliente ve requerimiento pre-configurado
   ↓
6. Cliente puede (opcional) refinar requerimiento
   ↓
7. [AI] Genera candidatos
   ↓
8. Cliente revisa y solicita asignación
   ↓
9. NTT notificado, aprobar/rechazar
   ↓
10. Estado final (Assigned/Rejected)
```

### 8.3 Flow 3: Feedback sin Cuenta

```
1. NTT genera link de feedback (token único)
   ↓
2. Cliente accede vía link
   ↓
3. Sistema valida token y proyecto asociado
   ↓
4. Cliente completa formulario (rating + comentarios)
   ↓
5. Feedback guardado
   ↓
6. [AI] Actualiza ranking de desarrollador
   ↓
7. NTT notificado de nuevo feedback
```

---

## 9. INTEGRATION REQUIREMENTS

### 9.1 Authentication & Identity

| System | Integration Type | Implementation Location | Data Exchanged |
|--------|----------------|----------------------|---------------|
| Azure AD / Okta | OIDC (NextAuth.js v5) | `packages/auth` + `apps/web/app/api/auth/[...nextauth]` | User profile, groups, roles |
| HR ATS | API REST | `apps/web/src/features/analytics/` (sync job in `apps/worker`) | Employee data, org structure |
| Jira | Webhook + API | `apps/worker/jobs/jira-sync.job.ts` | Ticket data, project tracking |

**NextAuth.js Configuration:**

```
apps/web/app/api/auth/[...nextauth]/route.ts
├── Providers (Azure AD, Okta)
├── Callbacks (signIn, session, jwt)
├── Database adapter (via packages/db)
└── Role/permission mapping (packages/auth/rbac.ts)
```

### 9.2 Talent Management

| System | Integration Type | Implementation Location | Data Exchanged |
|--------|----------------|----------------------|---------------|
| HR ATS | API REST | `packages/db/` (seed script + sync job) | Employee profiles, skills, availability |
| Performance Mgmt | API REST | `apps/web/src/features/analytics/` | Historical feedback, ratings |
| Learning Platform | API REST | `packages/db/` (periodic sync) | Certifications, training completed |

**HR ATS Integration (Prisma Seed/Import):**

```
packages/db/prisma/seed.ts
├── Import employees from HR ATS CSV/JSON
├── Populate DeveloperProfile entities
├── Import existing skills/experience
└── Set initial availability status
```

### 9.3 Communications

| System | Integration Type | Implementation Location | Data Exchanged |
|--------|----------------|----------------------|---------------|
| Microsoft Teams | Webhook | `packages/observability/src/notifications/teams.ts` + `apps/worker/jobs/notifications.job.ts` | Assignment notifications, status updates |
| Slack | Webhook | `packages/observability/src/notifications/slack.ts` | Assignment notifications, status updates |
| Email Service | SMTP/SendGrid/Resend | `packages/observability/src/notifications/email.ts` | Assignment requests, feedback requests |

**Notification Architecture:**

```
Assignment Request Created
    ↓
packages/domain/use-cases/RequestAssignment.ts
    ↓ (emit event)
packages/contracts/events/assignment-requested.event.ts
    ↓
apps/worker/jobs/notifications.job.ts (BullMQ queue)
    ↓
packages/observability/src/notifications/
    ├── email.ts (SMTP/SendGrid)
    ├── teams.ts (Webhook)
    └── slack.ts (Webhook)
```

### 9.4 AI Service Integration

| Component | Integration Type | Implementation Location | Notes |
|-----------|----------------|----------------------|-------|
| OpenAI GPT-4o | API SDK | `apps/ai/src/providers/llm/openai.ts` | LLM for generation tasks |
| aXet | API SDK | `apps/ai/src/providers/llm/axet.ts` | Alternative LLM |
| Pinecone | API SDK | `apps/ai/src/providers/vector_db/pinecone.ts` | Vector storage for embeddings |
| Azure Document Intelligence | API SDK | `apps/ai/src/pipelines/ingest/azure-textract.ts` | OCR + document extraction |

**AI Service Communication Pattern:**

```
Next.js Route Handler (apps/web/app/api/requirements/[id]/candidates/route.ts)
    ↓
Validate request with Zod (packages/contracts)
    ↓
Call use case: packages/domain/use-cases/GenerateCandidates.ts
    ↓
Use case calls AI port: ports/CandidateGenerator.port.ts
    ↓
Port implementation: apps/ai/api/routes/generate-candidates.ts
    ↓
Internal AI service call (HTTP/gRPC or direct for hackathon)
    ↓
Response back through use case → route handler → client
```

### 9.5 Document Storage Integration

| System | Integration Type | Implementation Location | Notes |
|--------|----------------|----------------------|-------|
| Azure Blob Storage / S3 | SDK | `packages/observability/src/storage/blob-storage.ts` | Document storage (PDF/DOCX) |
| CDN (Cloudflare/Azure Front Door) | CDN | Infrastructure config | Static asset delivery |

---

## 10. SECURITY & COMPLIANCE

### 10.1 Authentication & Authorization
- **Authentication:** SSO via OpenID Connect (Azure AD / Okta)
- **Authorization:** RBAC (Role-Based Access Control)
  - `ROLE_CLIENT`: Access own projects, request assignments, give feedback
  - `ROLE_NTT_STAFFING`: Manage all projects, approve assignments, view analytics
  - `ROLE_DEVELOPER`: Edit own profile, add evidence, view own assignments
- **Token Management:** JWT access tokens (15 min), refresh tokens (7 days)

### 10.2 Data Protection
| Protection | Implementation |
|------------|----------------|
| Encryption at Rest | AES-256 with customer-managed keys |
| Encryption in Transit | TLS 1.3 with perfect forward secrecy |
| PII Masking | Sensitive data masked in logs and non-authorized views |
| Data Retention | Configurable retention (30 days - 5 years) |
| Right to Deletion | Full data wipe within 30 days of request |

### 10.3 Compliance
| Standard | Requirement |
|----------|-------------|
| GDPR | Data subject rights, consent management, DPO access |
| ISO 27001 | Information security management system |
| SOC 2 Type II | Security, availability, processing integrity |
| HIPAA (if applicable) | PHI protection, audit trails |

### 10.4 Audit & Logging
- **Audit Log:** All CRUD operations logged with:
  - Timestamp (UTC)
  - User ID and IP address
  - Action performed
  - Entity affected
  - Before/after state (for updates)
- **Retention:** Audit logs retained for 7 years
- **Access:** Audit logs accessible only to authorized compliance team

---

## 11. KPIS & SUCCESS METRICS

### 11.1 Primary KPIs (Business Impact)

| KPI | Definition | Target | Measurement |
|-----|------------|--------|-------------|
| Time-to-Staff | Días desde solicitud a asignación confirmada | ≤ 4 días | Median por proyecto |
| Assignment Acceptance Rate | % de asignaciones aceptadas por cliente | ≥ 90% | % de Assigned vs Requested |
| Post-Assignment Rejection Rate | % de asignaciones rechazadas post-approval | ≤ 5% | % de rechazos post-assigned |
| Client NPS | Net Promoter Score de clientes | ≥ 60 | Encuesta post-cierre |
| Talent Utilization | % de talento asignado vs disponible | ≥ 85% | Mensual por skill/seniority |

### 11.2 Secondary KPIs (Product & User Experience)

| KPI | Definition | Target | Measurement |
|-----|------------|--------|-------------|
| AI Recommendation Acceptance | % de clientes que aceptan primer candidato recomendado | ≥ 70% | Click-tracking |
| Average Candidates Reviewed | Promedio de candidatos revisados por solicitud | ≤ 5 | Event tracking |
| Link Usage Rate | % de clientes que usan links sin cuenta | ≥ 40% | Link clicks vs logins |
| Feedback Completion Rate | % de proyectos con feedback al cierre | ≥ 95% | Feedback count / Closed projects |
| Profile Completeness | % de perfiles con skills + experiencia completos | ≥ 90% | Developer profiles |

### 11.3 Technical KPIs

| KPI | Definition | Target | Measurement |
|-----|------------|--------|-------------|
| AI Response Time | P95 latency de generación de candidatos | ≤ 10s | APM metrics |
| Document Processing Time | P95 latency de análisis de documento | ≤ 15s | APM metrics |
| Uptime | % de tiempo plataforma disponible | ≥ 99.5% | Monitoring dashboard |
| Error Rate | % de requests con error 5xx | ≤ 0.1% | Log aggregation |

### 11.4 Analytics Dashboard Views

#### View 1: Demand Analytics (NTT Manager)
- Skills más demandados (últimos 30/90/180 días)
- Clientes más frecuentes (volumen de proyectos)
- Distribución por tipo de servicio (Projects vs Services)
- Tiempo promedio de staffing por cliente

#### View 2: Talent Analytics (NTT Manager)
- Disponibilidad por skill/seniority
- Top performers (basado en feedback)
- Talent en riesgo (feedback negativo recurrente)
- Distribución geográfica del talento

#### View 3: Quality Analytics (NTT Manager)
- NPS por cliente y período
- Tasa de aceptación por tipo de proyecto
- Feedback positivo/negativo por desarrollador
- Tendencia de satisfacción cliente

---

## 12. ROADMAP & PHASING

### 12.1 Phase 1: MVP (Q2 2026) - 3 Months

**Scope:** Core functionality for staffing with clients with accounts

| Epic | Key Features | Success Criteria |
|------|--------------|------------------|
| Discovery | Project creation, requirement input (chat + docs), document intelligence | 10 pilot projects |
| AI Matching | Candidate generation, match scoring, AI explanations | 85% accuracy in top 3 recommendations |
| Assignment | Assignment request, approval flow, state management | End-to-end flow from request to assigned |
| Profiles | Developer profile editing, skills management, experience tracking | 80% profile completeness |

**Exclusions:** Shareable links, advanced analytics, multi-language

### 12.2 Phase 2: Scale & Enhancements (Q3 2026) - 3 Months

| Epic | Key Features | Success Criteria |
|------|--------------|------------------|
| No-Account Access | Shareable links for search and feedback, token management | 40% of requests via links |
| Feedback System | Mid-project feedback, mandatory close feedback, feedback-driven learning | 95% feedback completion rate |
| Analytics | Demand/talent/quality dashboards, reporting | Weekly analytics reviews by NTT |
| Evidence Management | Jira ticket integration, natural language evidence | 60% of developers using evidence feature |

### 12.3 Phase 3: Optimization (Q4 2026) - 3 Months

| Epic | Key Features | Success Criteria |
|------|--------------|------------------|
| Multi-Language | Full support for English + Spanish | 20% of clients using English |
| Advanced AI | Pattern learning by client, customizable matching weights | 90% recommendation acceptance |
| Integrations | HR ATS sync, Jira deep integration, Teams/Slack notifications | 5 enterprise integrations live |
| Mobile App | Native iOS/Android apps for developers | 50% of developer interactions via mobile |

### 12.4 Phase 4: Enterprise Scale (Q1 2027+)

| Epic | Key Features |
|------|--------------|
| Global Rollout | Multi-region deployment, local compliance |
| Advanced Analytics | Predictive analytics, demand forecasting |
| Marketplace | External talent pool integration |
| AI Co-pilot | Conversational assistant for staffing managers |

---

## 13. RISK ASSESSMENT

### 13.1 Risk Matrix

| Risk Category | Risk | Impact | Probability | Mitigation Strategy |
|---------------|------|--------|-------------|---------------------|
| **Technical** | IA generando recomendaciones de baja calidad | High | Medium | A/B testing con reglas legacy, feedback loop humano en fase inicial |
| **Technical** | Latencia alta en generación de candidatos | Medium | Medium | Caching, async processing, fallback a búsqueda tradicional |
| **Security** | Exposición de datos confidenciales en documentos | Critical | Low | PII masking, encryption, access controls, audit trails |
| **Adoption** | Resistencia de clientes a usar nueva plataforma | High | Medium | Cambio gradual, incentivos, training, onboarding personalizado |
| **Adoption** | Desarrolladores no completan perfiles | Medium | High | Gamification, reminders, integración con HR ATS para auto-poblado |
| **Compliance** | Violación de GDPR/SOC 2 | Critical | Low | Privacy by design, regular audits, DPO review |
| **Integration** | Falta de integración con sistemas legacy | High | Medium | API-first architecture, middleware layer, phased rollout |

### 13.2 Contingency Plans

| Scenario | Trigger | Action Plan |
|----------|---------|-------------|
| IA recommendation accuracy < 70% | Post-MVP testing | Incrementar peso de matching tradicional, agregar revisión humana |
| Platform downtime > 1 hour | Production incident | Activar proceso manual de staffing (legacy), comunicar proactivamente |
| Negative feedback from early adopters | NPS < 40 | Investigar causas, ajustar UX, ofrecer soporte personalizado |
| Integration delays with HR ATS | Phase 2 kickoff | Manual profile import, priorizar API development |

---

## APPENDICES

### Appendix A: Glossary

| Term | Definition |
|------|------------|
| **SSX-AI** | Smart Staffing AI Experience, nombre de la plataforma |
| **Time-to-Staff** | Tiempo desde solicitud de cliente hasta asignación confirmada |
| **Match Score** | Puntuación (0-100) de compatibilidad candidato-proyecto |
| **Embedding** | Representación vectorial de texto para búsqueda semántica |
| **Shareable Link** | URL única con token para acceso sin autenticación |
| **E2E/SOW/RFP** | Tipos de documentos de requerimiento de cliente |
| **NTT DATA** | Empresa propietaria de la plataforma y servicio de staffing |

### Appendix B: Assumptions

1. NTT DATA tiene acceso a base de datos de talento y feedback histórico
2. Clientes tienen procesos establecidos de staffing que pueden ser evolucionados
3. La plataforma está inicialmente enfocada en mercado de NTT DATA (LatAm/ES)
4. Budget disponible para desarrollo y operación por 12 meses
5. Equipo de desarrollo disponible: 5 FTE (2 frontend, 2 backend, 1 ML engineer)
6. Equipo de producto disponible: 1 PM, 1 Designer

### Appendix C: Dependencies

| Dependency                        | Type     | Owner       | Status      |
| --------------------------------- | -------- | ----------- | ----------- |
| OpenAI GPT-4o Enterprise access   | External | OpenAI      | Pending     |
| Azure AD / Okta SSO configuration | Internal | IT Security | In Progress |
| HR ATS data export                | Internal | HR          | Planned     |
| Budget approval                   | Internal | Finance     | Approved    |
| Legal review (GDPR, contracts)    | Internal | Legal       | Pending     |

---

**Document Control**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-01-12 | Product Team | Initial PRD - Based on Hackathon scope |

---

**Approval**

| Role | Name | Date | Signature |
|------|------|------|----------|
| Product Owner | [TBD] | | |
| Engineering Lead | [TBD] | | |
| Business Stakeholder | [TBD] | | |
| Security Officer | [TBD] | | |

---

*END OF DOCUMENT*
