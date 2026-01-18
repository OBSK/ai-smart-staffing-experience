# Navegación del Módulo Search & Match

## Flujo Completo del Usuario

### 1. Entrada al Sistema
```
Usuario recibe link: https://ssx-ai.com/search-match
                     ↓
              Redirect automático
                     ↓
        /search-match/access
```

### 2. Client Access Registration (`/search-match/access`)
**Propósito**: Capturar información básica del cliente

**Interacciones**:
- Formulario con nombre y email
- Botón "START DISCOVERY" → `/search-match/discovery`
- Toggle de tema oscuro/claro

**Código clave**:
```tsx
router.push("/search-match/discovery");
```

---

### 3. Initial AI Discovery (`/search-match/discovery`)
**Propósito**: Definir requerimientos del proyecto

**Interacciones**:
- Input de texto libre para requerimientos
- Botón de búsqueda → `/search-match/processing`
- Sugerencias rápidas (clickeables)
- Upload de documentos (futuro)

**Código clave**:
```tsx
const handleSubmit = () => {
  if (requirement.trim()) {
    router.push("/search-match/processing");
  }
};
```

---

### 4. Synthesizing Matches (`/search-match/processing`)
**Propósito**: Loading state mientras AI procesa

**Características**:
- Animación de esfera AI
- Pasos de procesamiento
- Redirect automático después de 3s

**Código clave**:
```tsx
useEffect(() => {
  const timer = setTimeout(() => {
    router.push("/search-match/matching");
  }, 3000);
  return () => clearTimeout(timer);
}, [router]);
```

---

### 5. AI Matching Workspace (`/search-match/matching`)
**Propósito**: Mostrar candidatos recomendados

**Interacciones**:
- Ver lista de candidatos con scores
- Botón "Schedule Interview" → Abre modal
- Botón "Full Dossier" → `/search-match/candidate/[id]`
- Chat flotante para refinar búsqueda

**Código clave**:
```tsx
<Link href={`/search-match/candidate/${candidate.id}`}>
  <button>Full Dossier</button>
</Link>
```

---

### 6. Candidate Deep Dive (`/search-match/candidate/[id]`)
**Propósito**: Vista detallada del candidato

**Interacciones**:
- Ver perfil completo
- Ver proyectos y experiencia
- Botón "Request Interview" → Abre modal
- Botón "Pre-Approve Candidate"

**Código clave**:
```tsx
const params = useParams();
// params.id contiene el ID del candidato

<button onClick={() => setIsModalOpen(true)}>
  Request Interview
</button>

<ScheduleInterviewModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  candidateName={candidate.name}
  candidateRole={candidate.role}
  candidateImage={candidate.image}
/>
```

---

## Modal: Schedule Interview

**Propósito**: Programar entrevista con el candidato

**Interacciones**:
- Seleccionar fecha y hora
- Elegir tipo de entrevista (Technical/Behavioral/Cultural)
- Seleccionar plataforma (Teams/Meet/Zoom)
- Agregar participantes adicionales
- Notas opcionales
- Botón "Send Interview Request" → Cierra modal y envía solicitud

**Uso**:
```tsx
import ScheduleInterviewModal from "../../components/ScheduleInterviewModal";

<ScheduleInterviewModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  candidateName="Alexander Wright"
  candidateRole="Principal Cloud Architect"
  candidateImage="/path/to/image.jpg"
/>
```

---

## Gestión de Estado

### Theme Toggle (Dark/Light Mode)
Cada página gestiona su propio estado de tema:

```tsx
const [isDark, setIsDark] = useState(false);

const toggleTheme = () => {
  setIsDark(!isDark);
  document.documentElement.classList.toggle("dark");
};

// En JSX
<div className={isDark ? "dark" : ""}>
  {/* contenido */}
</div>
```

### Modal State
```tsx
const [isModalOpen, setIsModalOpen] = useState(false);

// Abrir modal
<button onClick={() => setIsModalOpen(true)}>
  Schedule Interview
</button>

// Cerrar modal
<ScheduleInterviewModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  // ...
/>
```

---

## Estilos y Componentes

### Glass Panel Effect
```css
.glass-panel {
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  box-shadow: 0 10px 30px -10px rgba(0, 96, 223, 0.05);
}
```

### Skill Tags
```tsx
// Primary (azul)
<span className="skill-tag skill-tag-primary">Java EE</span>

// Cloud (verde)
<span className="skill-tag skill-tag-cloud">AWS EKS</span>

// Framework (púrpura)
<span className="skill-tag skill-tag-framework">React</span>
```

### AI Rationale Card
```tsx
<div className="ai-rationale-gradient border border-blue-100/30 dark:border-blue-900/10 rounded-[32px] p-8">
  <div className="flex items-center gap-3 mb-6">
    <div className="p-1.5 bg-[var(--ntt-blue)] text-white rounded-lg">
      <span className="material-symbols-outlined text-xl">neurology</span>
    </div>
    <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-[var(--ntt-blue)]">
      AI Match Rationale
    </h4>
  </div>
  {/* contenido */}
</div>
```

---

## Datos de Ejemplo

Los datos de candidatos están hardcodeados en cada página. Para producción, estos vendrían de una API:

```tsx
// En /search-match/matching/page.tsx
const candidates = [
  {
    id: "alexander-wright",
    name: "Alexander Wright",
    role: "Principal Cloud Architect",
    matchScore: 98,
    // ...más datos
  },
  // ...más candidatos
];

// En /search-match/candidate/[id]/page.tsx
const params = useParams();
// En producción: fetch(`/api/candidates/${params.id}`)
const candidate = {
  id: params.id,
  name: "Alexander Wright",
  // ...datos completos
};
```

---

## Testing Manual

### Flujo Completo
1. Navegar a `http://localhost:3000/search-match`
2. Llenar formulario de acceso
3. Describir requerimiento o usar sugerencia
4. Esperar procesamiento (3s)
5. Ver resultados de matching
6. Click en "Full Dossier"
7. Ver detalle del candidato
8. Click en "Request Interview"
9. Llenar formulario del modal
10. Enviar solicitud

### Verificar
- ✅ Todas las transiciones funcionan
- ✅ Theme toggle funciona en todas las páginas
- ✅ Modal se abre y cierra correctamente
- ✅ Links funcionan correctamente
- ✅ Estilos son consistentes
- ✅ Responsive design funciona

---

## Próximos Pasos de Desarrollo

1. **Integración con API**
   - Crear endpoints en `/api/search-match/`
   - Conectar formularios con backend
   - Implementar autenticación opcional

2. **Mejoras de UX**
   - Agregar transiciones entre páginas
   - Implementar skeleton loaders
   - Agregar toast notifications

3. **Features Adicionales**
   - Upload real de documentos
   - Parsing de PDFs con IA
   - Comparación de candidatos lado a lado
   - Historial de búsquedas
   - Favoritos y guardados

4. **Analytics**
   - Tracking de interacciones
   - Métricas de conversión
   - A/B testing de UI
