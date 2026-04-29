# 🚂 Project Handoff: Mini Motorways / Townscaper Style Game

## Context
Estoy iniciando un proyecto de visualización 3D web con estética inspirada en **Mini Motorways**, **Townscaper** y **Dorfromantik**. Trabajé previamente con otro Claude para definir la dirección técnica. Aquí está el resumen completo.

## Visión del Proyecto
Crear una experiencia web donde objetos (trenes, vehículos, fluidos en ductos, etc.) siguen caminos animados sobre un mundo isométrico 3D. El énfasis está en:
- **Animaciones suaves y satisfactorias** (estilo Mini Motorways)
- **Estética cinematográfica low-poly** con bordes definidos (estilo Townscaper)
- **Atmósfera relajante** con paleta de colores armoniosa (estilo Dorfromantik)

## Stack Decidido

| Tecnología | Versión | Propósito |
|---|---|---|
| Svelte | 5.x (con runes) | Framework UI |
| SvelteKit | latest | Routing y build |
| Three.js | latest | Motor 3D |
| Threlte | `@threlte/core` + `@threlte/extras` | Three.js declarativo para Svelte |
| TypeScript | latest | Type safety |

**¿Por qué Threlte sobre Three.js puro?** Cleanup automático de geometrías/materiales (evita memory leaks), reactividad nativa con stores de Svelte, componentización real, y `@threlte/extras` provee OrbitControls, Edges, HTML, Grid, etc. listos para usar.

## Decisiones Técnicas Clave

### 1. Cámara: PerspectiveCamera con FOV bajo (~35°) en ángulo isométrico
- Posición: `[20, 20, 20]` mirando a `[0, 0, 0]`
- NO usar OrthographicCamera (se ve muy plana y técnica)
- El FOV bajo simula isométrico pero conserva profundidad cinematográfica
- Es lo que usan Mini Metro/Monument Valley

### 2. Animación de paths: CatmullRomCurve3
- Usar `curve.getPointAt(t)` para posición
- Usar `curve.getTangentAt(t)` para orientación tangente
- Loop con `closed: true` en la curva
- Easing en `t` para movimiento natural (no lineal)

### 3. Estética visual obligatoria
- **Sombras suaves**: `PCFSoftShadowMap`
- **Tone mapping**: `THREE.ACESFilmicToneMapping` con exposure ~1.0
- **Bordes estilizados**: `<Edges>` de @threlte/extras (look Townscaper)
- **Niebla sutil**: `<T.Fog>` color claro para profundidad (look Dorfromantik)
- **Iluminación**: 3 puntos (key directional, fill ambient, rim light opcional)
- **Paleta limitada**: 4-6 colores armoniosos, NO usar colores primarios saturados

### 4. Postprocessing recomendado
- Bloom sutil (intensidad 0.3-0.5) para look mágico
- Ambient occlusion para profundidad en esquinas
- Considerar `@threlte/extras` `<Suspense>` para loading states

## Estructura de Componentes Sugerida

```
src/
├── lib/
│   ├── three/
│   │   ├── Scene.svelte           # Setup principal (cámara, luces, env)
│   │   ├── World.svelte           # Terreno y ambiente
│   │   ├── Train.svelte           # Componente de tren reutilizable
│   │   ├── Track.svelte           # Vías/caminos visuales
│   │   ├── PathFollower.svelte    # Lógica genérica de seguir un path
│   │   └── Building.svelte        # Edificios estilo low-poly
│   ├── stores/
│   │   ├── camera.ts              # Estado de cámara
│   │   └── world.ts               # Estado del mundo
│   └── utils/
│       ├── curves.ts              # Helpers para crear paths
│       └── easing.ts              # Funciones de easing
└── routes/
    └── +page.svelte               # Entry point
```

## Configuración Crítica de Three.js

```typescript
// En el Canvas de Threlte
{
  shadows: true,
  toneMapping: THREE.ACESFilmicToneMapping,
  toneMappingExposure: 1.0,
  outputColorSpace: THREE.SRGBColorSpace,
  antialias: true,
  alpha: false,
}
```

## Primer Hito (MVP)
1. Setup inicial Svelte + Threlte funcionando
2. Cámara isométrica con OrbitControls (rotación con mouse)
3. Un terreno tipo grid o plano simple
4. Un objeto (cubo por ahora) siguiendo un CatmullRomCurve3 cerrada
5. Iluminación de 3 puntos
6. Sombras suaves
7. Bordes Edges en los meshes para look Townscaper

## Recursos de Referencia
- Threlte docs: https://threlte.xyz
- Mini Motorways: referencia de animación de paths y feel
- Townscaper: referencia de bordes y paleta
- Dorfromantik: referencia de atmósfera y niebla

## Lo Que NO Quiero
- ❌ OrthographicCamera (look demasiado plano)
- ❌ Three.js puro sin Threlte (perdería reactividad de Svelte)
- ❌ Pixel art 2D (estamos en 3D real)
- ❌ Colores saturados primarios (NO #FF0000, sí #C44536 tipo terracota)
- ❌ Sombras duras
- ❌ Movimientos lineales sin easing

## Mi Workflow
- Trabajo en servidor remoto vía SSH cuando uso Claude Code CLI
- Para este proyecto trabajo localmente en VS Code con Claude
- Soy desarrollador de Svelte experimentado, así que puedo manejar conceptos avanzados directo

## Petición Inicial
Por favor ayúdame a:
1. Crear el proyecto SvelteKit con Threlte instalado
2. Configurar la cámara isométrica con look cinematográfico
3. Implementar el primer "PathFollower" genérico que pueda reutilizar
4. Aplicar la estética base (sombras, tone mapping, edges, niebla)

Empecemos con un MVP funcional antes de añadir complejidad.
