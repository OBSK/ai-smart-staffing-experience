# Sistema de Feedback - Rutas y Navegación

## 🗺️ Mapa de Rutas

```
📦 /feedback
├── 📄 page.tsx                    → Redirección a /project-evaluation
├── 📄 layout.tsx                   → Layout compartido (navbar, dark mode, gradientes)
├── 📄 README.md                    → Documentación completa
│
├── 📁 /project-evaluation
│   └── 📄 page.tsx                → Listado de desarrolladores del proyecto
│       ├── Grid de 3 tarjetas
│       ├── Click → /evaluate/[id]
│       └── Proyecto: "Banking Infrastructure Overhaul"
│
├── 📁 /evaluate/[id]
│   └── 📄 page.tsx                → Evaluación individual
│       ├── Sidebar con info del dev
│       ├── Sistema de rating ⭐⭐⭐⭐⭐
│       ├── Opciones de respuesta rápida
│       ├── Textarea para comentarios
│       ├── AI Tags (Problem Solving, Technical Leadership)
│       ├── Botón "Continue" → /processing
│       └── Progress bar 40%
│
├── 📁 /processing
│   └── 📄 page.tsx                → Estado de procesamiento AI
│       ├── Animación de orbe AI
│       ├── Estados: Analyzing → Generating → Finalizing
│       ├── Auto-redirect (3s) → /complete
│       └── Progress bar animado
│
└── 📁 /complete
    └── 📄 page.tsx                → Confirmación y resumen
        ├── ✓ Check de éxito
        ├── Resumen AI con temas clave
        ├── Métricas: Rating 4.8/5, Input Depth: High
        ├── Botón "Evaluate Another" → /project-evaluation
        └── Botón "Return to Dashboard" → /dashboard
```

## 🔄 Flujo de Usuario

```
INICIO
  ↓
┌─────────────────────────┐
│  /feedback              │ Auto-redirect
│  (Loader)               │
└─────────────────────────┘
  ↓
┌─────────────────────────┐
│ /feedback/              │
│ project-evaluation      │ ← Puede volver aquí desde /complete
│                         │
│ • Alexander Wright      │
│ • Elena Rodriguez       │ Click en tarjeta
│ • Marcus Chen           │
└─────────────────────────┘
  ↓
┌─────────────────────────┐
│ /feedback/evaluate/     │
│ [alexander-wright]      │
│                         │
│ [Sidebar]  [Form]       │
│ • Photo    • Rating ⭐   │
│ • Info     • Options    │
│ • Stats    • Comments   │
│            • AI Tags    │
│                         │ Click "Continue Evaluation"
└─────────────────────────┘
  ↓
┌─────────────────────────┐
│ /feedback/processing    │
│                         │
│    🔵 AI Orbe          │
│   Animación             │
│                         │
│ Analyzing Data...       │ Auto (3 segundos)
└─────────────────────────┘
  ↓
┌─────────────────────────┐
│ /feedback/complete      │
│                         │
│ ✓ Evaluation Complete   │
│                         │
│ AI Summary:             │
│ • Key Themes            │
│ • Session Metrics       │
│                         │
│ [Evaluate Another]      │ → Vuelve a project-evaluation
│ [Return to Dashboard]   │ → Va a /dashboard
└─────────────────────────┘
```

## 🎨 Características de Diseño

### Layout Global (`layout.tsx`)
- ✅ Navbar con logo SSX-AI
- ✅ Indicador "AI Engine Active" (pulsante)
- ✅ Dark mode toggle
- ✅ Gradientes de fondo radiales
- ✅ Efectos decorativos blur

### Glassmorphism
Todos los paneles principales usan:
```css
backdrop-filter: blur(24px)
background: rgba(255, 255, 255, 0.7) / rgba(15, 23, 42, 0.6)
border: 1px solid glass-border
```

### Animaciones
- **Hover Effects**: translateY(-8px) en tarjetas
- **AI Orb**: 
  - Core: float-orb (4s)
  - Glow: pulse-orb (6s)
  - Rings: rotate-slow (8s-12s)
- **Progress Bar**: progress-move (3s infinite)
- **Transitions**: Todas con cubic-bezier o ease-in-out

## 💾 Data Structure

### Developer Type
```typescript
type Developer = {
  id: string;              // "alexander-wright"
  name: string;            // "Alexander Wright"
  role: string;            // "Principal Cloud Architect"
  image: string;           // URL de Googleusercontent
  project: string;         // "Banking Infra"
  engagement: string;      // "6 Months"
  phase: string;           // "2 of 5"
  badge?: "star" | "bolt" | "verified_user";
  badgeColor?: string;     // "bg-emerald-500"
};
```

### Desarrolladores Incluidos
1. **Alexander Wright** (alexander-wright)
   - Principal Cloud Architect
   - Badge: star (emerald)

2. **Elena Rodriguez** (elena-rodriguez)
   - Lead Systems Architect
   - Badge: bolt (amber)

3. **Marcus Chen** (marcus-chen)
   - Security Compliance Lead
   - Badge: verified_user (indigo)

## 🛠️ Tecnologías Usadas

- **Framework**: Next.js 15 (App Router)
- **Rendering**: CSR (Client-Side Rendering) - todas las páginas usan "use client"
- **Routing**: useRouter, useParams de next/navigation
- **State**: useState de React
- **Styling**: Tailwind CSS + CSS-in-JS (styled jsx) para animaciones
- **Icons**: Material Symbols Outlined de Google Fonts
- **Type Safety**: TypeScript con tipos estrictos

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px (md)
  - Grid: 1 columna
  - Flex: columna
  
- **Tablet**: 768px - 1024px (md-lg)
  - Grid: 2 columnas
  
- **Desktop**: > 1024px (lg)
  - Grid: 3 columnas
  - Sidebar + Main content

### Layout Adaptativos
```tsx
// Project evaluation grid
grid-cols-1 md:grid-cols-2 lg:grid-cols-3

// Complete page summary
grid-cols-1 md:grid-cols-2

// Complete page buttons
flex-col md:flex-row
```

## 🎯 Próximos Pasos Sugeridos

1. **Integración con Backend**
   - Conectar con API real de desarrolladores
   - Guardar evaluaciones en base de datos
   - Autenticación de usuarios

2. **Validación de Formularios**
   - Requerir rating antes de continuar
   - Validar comentarios mínimos
   - Toast notifications

3. **Estados de Carga**
   - Skeletons durante fetch
   - Error boundaries
   - Retry logic

4. **Analytics**
   - Track tiempo en cada página
   - Heatmaps de interacción
   - Métricas de completion rate

5. **Accesibilidad**
   - ARIA labels
   - Keyboard navigation
   - Screen reader support
   - Focus management

## 🔗 Integración con Otras Rutas

### Desde Dashboard
```tsx
// En dashboard, agregar link:
<Link href="/feedback">
  Evaluate Project Team
</Link>
```

### Hacia Dashboard
```tsx
// Ya implementado en /complete:
router.push("/dashboard")
```

## 📖 Comandos Útiles

```bash
# Desarrollo
pnpm dev

# Navegar directamente a feedback
http://localhost:3000/feedback

# Test de rutas específicas
http://localhost:3000/feedback/project-evaluation
http://localhost:3000/feedback/evaluate/alexander-wright
http://localhost:3000/feedback/processing
http://localhost:3000/feedback/complete
```

## ✅ Checklist de Implementación

- [x] Layout compartido con navbar y dark mode
- [x] Página raíz con redirección
- [x] Listado de desarrolladores (project-evaluation)
- [x] Evaluación individual con parámetro dinámico
- [x] Página de procesamiento con animaciones AI
- [x] Página de confirmación con resumen
- [x] Navegación conectada entre todas las páginas
- [x] Estilos consistentes con glassmorphism
- [x] Dark mode funcional
- [x] Responsive design
- [x] Sin errores de TypeScript
- [x] Documentación completa

## 🎨 Paleta de Colores

```css
/* Primary */
--ntt-blue: #0060DF;
--ntt-blue-soft: rgba(0, 96, 223, 0.04);
--ntt-blue-glow: rgba(0, 96, 223, 0.12);

/* Glass */
--glass-bg: rgba(255, 255, 255, 0.7);          /* Light */
--glass-bg-dark: rgba(15, 23, 42, 0.6);        /* Dark */
--glass-border: rgba(255, 255, 255, 0.8);      /* Light */
--glass-border-dark: rgba(255, 255, 255, 0.05); /* Dark */

/* Status Colors */
--emerald-500: #10B981;  /* Success */
--amber-400: #FBBF24;    /* Warning */
--indigo-500: #6366F1;   /* Info */
--blue-500: #3B82F6;     /* Processing */
```

## 🚀 Performance

- **Code Splitting**: Cada ruta se carga por separado
- **Image Optimization**: Next.js Image (si se usa en el futuro)
- **CSS**: Tailwind con JIT compiler
- **Animations**: CSS keyframes (GPU accelerated)
- **Auto-redirect**: useEffect con cleanup para evitar memory leaks
