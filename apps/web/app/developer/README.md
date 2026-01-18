# Developer Module

## Rutas Creadas

### `/developer` - Skill Management & Evidence Analysis
Página principal del módulo de desarrolladores con modales integrados. Muestra:
- Perfil del desarrollador (editable)
- Panel de habilidades técnicas organizadas por categorías
- Timeline de evolución de habilidades
- Área para subir evidencias y analizarlas con IA
- **Modal de Análisis**: Aparece como overlay durante el procesamiento
- **Modal de Revisión**: Muestra los resultados del análisis AI

**Características:**
- Client-Side Rendering (CSR)
- Gestión de habilidades con niveles (1-5)
- Búsqueda de tecnologías
- Estado de modal local (analyzing / reviewing / none)
- Transición automática de analyzing a reviewing después de 8 segundos

## Modales

### Modal de Análisis (Analyzing State)
Se muestra cuando el usuario hace clic en "Analyze & Update":
- Animación de orbe AI con anillos giratorios
- Barra de progreso animada
- Transición automática a modal de revisión después de 8 segundos
- Overlay con backdrop blur sobre el contenido principal

### Modal de Revisión (Reviewing State)
Se muestra después del análisis:
- Insights extraídos (evolución de skills, nuevas skills detectadas)
- Vista previa de entrada en el timeline
- Campo de feedback para refinar el análisis
- Botones para aprobar o descartar los cambios
- Overlay con backdrop blur sobre el contenido principal

## Componentes Reutilizables

### Estilos CSS Añadidos (globals.css):
- `.skill-tag` - Tags de habilidades con 3 variantes (primary, cloud, framework)
- `.level-indicator` - Indicador visual de nivel de habilidad (1-5 dots)
- `.custom-scrollbar` - Scrollbar personalizado
- `.timeline-line` - Línea de timeline con pseudo-elemento
- `.modal-blur` - Backdrop blur para modales
- `.content-card` - Cards de contenido con borde y sombra
- `.ai-orb-*` - Animaciones del orbe de IA
- Animaciones: `pulse`, `spin`, `spin-reverse`, `progress-fill`

## Flujo de Usuario

1. Usuario visita `/developer` y ve su perfil y habilidades
2. Usuario sube evidencia (código, PR, documentación)
3. Click en "Analyze & Update" → muestra modal de análisis
4. Modal de análisis muestra animación de procesamiento (8 segundos)
5. Transición automática a modal de revisión
6. Usuario revisa insights y puede:
   - Aprobar y sincronizar → cierra modal y actualiza datos
   - Descartar → cierra modal sin cambios
   - Dar feedback → refinar análisis

## Tecnologías

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Client-Side Rendering (CSR) con `"use client"`

## Notas de Diseño

- Paleta de colores: NTT Blue (#0060DF) como color principal
- Tipografía: Inter (ya configurada globalmente)
- Glass morphism effects en paneles
- Animaciones suaves y transiciones
- Soporte para modo oscuro
- Responsive design
