# Search & Match Module - SSX-AI

Módulo de búsqueda y matching de candidatos basado en IA para el sistema SSX-AI.

## 📁 Estructura de Rutas

Todas las rutas están **fuera del dashboard** para permitir acceso sin autenticación mediante links compartidos.

### Flujo Principal

1. **`/search-match/access`** - Client Access Registration
   - Formulario de registro para clientes
   - Captura nombre y email
   - Redirección automática a Discovery

2. **`/search-match/discovery`** - Initial AI Discovery State
   - Chat para describir requerimientos
   - Upload de documentos (PDF/DOCX)
   - Sugerencias rápidas de perfiles comunes
   - Botón de búsqueda AI-powered

3. **`/search-match/processing`** - Synthesizing Matches
   - Estado de loading mientras AI procesa
   - Animación de esfera AI
   - Indicadores de progreso
   - Redirección automática a resultados (3s)

4. **`/search-match/matching`** - AI Matching Workspace
   - Lista de candidatos con score AI
   - Cards con rationale personalizado
   - Vista previa de experiencia
   - Botones de acción (Interview/Dossier)
   - Chat flotante para refinar búsqueda

5. **`/search-match/candidate/[id]`** - Candidate Deep Dive
   - Perfil completo del candidato
   - AI Strategic Rationale
   - Skill Proficiency (categorizado)
   - Project Evidence (timeline)
   - Floating action bar
   - Modal de programación de entrevista

## 🎨 Características de Diseño

### Estilos Consistentes
- Variables CSS globales (`--ntt-blue`, `--glass-bg`, etc.)
- Glass morphism effects
- Dark mode completo
- Animaciones suaves

### Componentes Reutilizables
- **ScheduleInterviewModal**: Modal para agendar entrevistas
- **Skill Tags**: Tags categorizados (Primary, Cloud, Framework)
- **Glass Panels**: Paneles con blur y transparencia
- **AI Rationale Cards**: Explicaciones generadas por IA

### Navegación
- Navbar consistente en todas las páginas
- Toggle de tema (light/dark)
- Logo y branding NTT DATA

## 🚀 Desarrollo

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Compilar para producción
pnpm build
```

## 📋 Rutas Disponibles

| Ruta | Descripción | Estado |
|------|-------------|--------|
| `/search-match/access` | Registro de cliente | ✅ |
| `/search-match/discovery` | Búsqueda AI | ✅ |
| `/search-match/processing` | Loading AI | ✅ |
| `/search-match/matching` | Resultados | ✅ |
| `/search-match/candidate/[id]` | Detalle candidato | ✅ |

## 🎯 Próximos Pasos

- [ ] Integrar con API backend
- [ ] Implementar autenticación opcional
- [ ] Agregar analytics de interacción
- [ ] Mejorar animaciones de transición
- [ ] Añadir más tipos de entrevista

## 🔗 Links de Referencia

- Diseños originales: `stitch_views/SeatchMatch/`
- Página de talento: `/dashboard/talent`
- Componentes UI: `packages/ui/src/`

---

**Nota**: Este módulo usa Client Side Rendering (CSR) para mayor interactividad y no requiere autenticación previa.
