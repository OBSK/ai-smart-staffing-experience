# Feedback System - SSX-AI

Este módulo contiene todas las páginas relacionadas con el sistema de evaluación y feedback de desarrolladores.

## 📁 Estructura de Rutas

### `/feedback`
- **Descripción**: Página raíz que redirige automáticamente a `/feedback/evaluate/alexander-wright`
- **Tipo**: Redirección automática (CSR)

### `/feedback/evaluate/[id]`
- **Descripción**: Página de evaluación individual de un desarrollador con 5 preguntas estructuradas
- **Tipo**: CSR con parámetro dinámico
- **Parámetro**: `id` - Identificador único del desarrollador (ej: "alexander-wright")
- **Funcionalidad**:
  - Sidebar con información del desarrollador
  - 5 preguntas estructuradas:
    1. Rating de desempeño técnico general
    2. Rating de comunicación efectiva
    3. Rating de cumplimiento de deadlines
    4. Rating de adaptabilidad a cambios
    5. Feedback de texto libre para áreas de crecimiento
  - Sistema de rating con estrellas (1-5) para preguntas tipo rating
  - Opciones de respuesta rápida personalizadas por pregunta
  - Área de comentarios con textarea para cada pregunta
  - Navegación entre preguntas con botones Previous/Next
  - Auto-guardado de respuestas al navegar entre preguntas
  - Botón "Submit Feedback" en la última pregunta que navega a `/feedback/processing`
  - Barra de progreso dinámica que muestra el % completado

### `/feedback/processing`
- **Descripción**: Página de estado de procesamiento con animación de AI
- **Tipo**: CSR con auto-redirección
- **Funcionalidad**:
  - Muestra animación de orbe de AI con anillos giratorios
  - Estados de procesamiento (Analyzing Data → Generating Models → Finalizing Report)
  - Barra de progreso animada
  - Auto-redirige a `/feedback/complete` después de 3 segundos

### `/feedback/complete`
- **Descripción**: Página de confirmación de evaluación completada
- **Tipo**: CSR
- **Funcionalidad**:
  - Ícono de check de éxito
  - Resumen generado por AI con temas clave
  - Métricas de la sesión (rating promedio, profundidad de input)
  - Dos opciones de navegación:
    - "Evaluate Another Team Member" → vuelve a `/feedback`
    - "Return to Project Dashboard" → va a `/dashboard`

## 🎨 Características de Diseño

### Layout Compartido
Todas las páginas comparten un layout con:
- **Navbar**: Logo SSX-AI, indicador de "AI Engine Active", botón de dark mode
- **Background**: Gradiente radial con efectos de blur decorativos
- **Glass morphism**: Paneles con efecto de vidrio esmerilado
- **Theme toggle**: Soporte para modo oscuro

### Estilos Consistentes
- **Tipografía**: Inter font family con weights variables
- **Colores**:
  - Primary: `--ntt-blue: #0060DF`
  - Glassmorphism con backdrop-filter
  - Gradientes azul claro para light mode, azul oscuro para dark mode
- **Animaciones**:
  - Hover effects en tarjetas con translateY
  - Pulse en indicadores
  - Rotación y float en orbe de AI
  - Transiciones suaves en todos los elementos interactivos

### Componentes Reutilizables
- **Glass Panel**: `.glass-panel` con backdrop-filter y borders
- **Material Icons**: Usando Google Material Symbols Outlined
- **Rating Stars**: Sistema interactivo con hover states
- **Progress Bars**: Con glow effects y animaciones

## 🔗 Flujo de Navegación

```
/feedback (auto-redirect)
    ↓
/feedback/evaluate/alexander-wright (5 preguntas de evaluación)
    ↓ (navegación entre preguntas 1-5)
    ↓ (submit feedback en pregunta 5)
/feedback/processing (procesamiento con AI)
    ↓ (auto-redirect después de 3s)
/feedback/complete (confirmación)
    ↓ (opciones finales)
    → /feedback (evaluar otro)
    → /dashboard (volver al dashboard)
```

## 🚀 Uso

### Navegar al sistema de feedback:
```
/feedback
```

### Evaluar un desarrollador específico:
```
/feedback/evaluate/alexander-wright
/feedback/evaluate/elena-rodriguez
/feedback/evaluate/marcus-chen
```

## 📝 Datos de Ejemplo

El sistema incluye 3 desarrolladores de muestra:
- **Alexander Wright** - Principal Cloud Architect
- **Elena Rodriguez** - Lead Systems Architect
- **Marcus Chen** - Security Compliance Lead

Todos pertenecen al proyecto "Banking Infrastructure Overhaul" con 6 meses de engagement.

## 🔧 Tecnologías

- **Next.js 15** - App Router con CSR
- **React 19** - Hooks (useState, useEffect, useRouter, useParams)
- **TypeScript** - Type safety completo
- **Tailwind CSS** - Utility-first styling
- **Material Symbols** - Iconografía
- **CSS Animations** - Keyframes personalizados para efectos de AI

## ✨ Características Especiales

1. **AI Orb Animation**: Animación compleja con múltiples capas (core, glow, rings) usando CSS keyframes
2. **Smart Routing**: Auto-redirección inteligente para mejor UX
3. **Responsive Design**: Grid adaptativo para diferentes tamaños de pantalla
4. **Dark Mode**: Soporte completo con toggle persistente
5. **Interactive Elements**: Stars con hover, botones con scale effects, textarea con mic button
6. **Progress Tracking**: Barra visual del progreso de evaluación
7. **AI Tags**: Detección automática de temas (Problem Solving, Technical Leadership)
