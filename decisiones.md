# Decisiones de Desarrollo - Calculadora Básica

## Estrategia de Branching

### ¿Por qué esta rama?
**Rama elegida:** `feature/calculadora-basica`

**Justificación:**
- Sigue la convención `feature/nombre-descriptivo` que es estándar en GitFlow
- El nombre es descriptivo y específico de la funcionalidad agregada
- Se separó de `main` para mantener la rama principal limpia y estable
- Permite desarrollo aislado sin afectar el código base principal

### ¿Por qué estos commits?

#### Commit 1: "feat: agregar funciones matemáticas básicas (sumar, restar, multiplicar, dividir)"
**Justificación:**
- **Atómico**: Contiene solo la implementación de las funciones matemáticas core
- **Funcional**: Cada función es independiente y completa
- **Reutilizable**: Las funciones pueden usarse sin depender del demo

#### Commit 2: "feat: agregar función demo para mostrar uso de calculadora con manejo de errores"
**Justificación:**
- **Atómico**: Contiene solo la funcionalidad de demostración
- **Separado del core**: El demo no afecta las funciones básicas
- **Valor agregado**: Incluye manejo de errores y casos de uso

## Convenciones Utilizadas

### Convenciones de Commit
**Formato:** `tipo: descripción clara en presente`

**Tipos utilizados:**
- `feat:` - Nueva funcionalidad para el usuario

**Razones:**
- Sigue Conventional Commits, estándar de la industria
- Facilita la generación automática de changelogs
- Mejora la legibilidad del historial de commits

### Convenciones de Naming
- **Ramas:** `feature/nombre-descriptivo-con-guiones`
- **Funciones:** `camelCase` (JavaScript standard)
- **Variables:** `camelCase` (JavaScript standard)

## Decisiones Técnicas

### ¿Por qué JavaScript vanilla?
- Simplicidad para demostrar conceptos de Git
- No requiere dependencias externas
- Fácil de ejecutar y probar

### ¿Por qué separar en dos commits?
1. **Principio de Responsabilidad Única**: Cada commit tiene una responsabilidad clara
2. **Facilita el debugging**: Si hay un problema con el demo, las funciones core siguen intactas
3. **Mejor para code review**: Los revisores pueden evaluar cada parte por separado
4. **Rollback granular**: Se puede deshacer el demo sin afectar las funciones básicas

### Manejo de Errores
- Implementé validación para división por cero
- Uso de try-catch en el demo para mostrar buenas prácticas

## Próximos Pasos Recomendados
1. Merge a `main` después de code review
2. Agregar tests unitarios (commit separado)
3. Considerar agregar más operaciones matemáticas (nueva feature branch)

---

# Gestión de Hotfix - Error Crítico en Producción

## Escenario del Error
**Error detectado:** Bug crítico en función `dividir()` que causaba falla en cualquier división (condición `b >= 0` en lugar de `b === 0`)

**Impact:** Aplicación se rompía completamente al ejecutar la demo de calculadora

## Estrategia de Hotfix Aplicada

### ¿Por qué rama hotfix?
**Rama elegida:** `hotfix/corregir-validacion-division`

**Justificación:**
- Sigue GitFlow standard para fixes críticos en producción
- Permite corrección inmediata sin esperar features en desarrollo
- Aísla el fix del desarrollo en curso
- Facilita aplicación rápida a producción

### Proceso de Integración

#### 1. Aplicación a Main (Merge)
**Método elegido:** `git merge hotfix/corregir-validacion-division`

**Razones:**
- **Fast-forward merge**: Limpio y directo
- **Preserva historial**: Mantiene la traceabilidad del hotfix
- **Standard para hotfix**: Práctica establecida en GitFlow
- **Sin conflictos**: Main solo tenía el bug, merge fue directo

#### 2. Aplicación a Rama de Desarrollo (Cherry-pick)
**Método elegido:** `git cherry-pick 1a7e6d0`

**Razones:**
- **Selectivo**: Solo aplica el fix específico, no todos los cambios de main
- **Preserva trabajo en curso**: No interfiere con features en desarrollo
- **Evita merge prematuro**: No mezcla rama de desarrollo con main antes de tiempo
- **Control granular**: Permite elegir exactamente qué cambios aplicar

### Resolución de Conflictos
**Conflicto encontrado:** Archivo modificado en ambas ramas (src/app.js)

**Resolución aplicada:**
- Mantener el fix del hotfix (condición `b === 0`)
- Preservar el comentario explicativo del fix
- Conservar las nuevas funciones de la rama de desarrollo
- Resolución manual limpia sin perder trabajo

### Comparación de Métodos de Integración

| Método | Ventajas | Desventajas | Cuándo usar |
|--------|----------|-------------|-------------|
| **Merge** | Preserva contexto completo, historial claro | Puede traer cambios no deseados | Para integrar hotfix a main |
| **Cherry-pick** | Selectivo, control granular | Puede crear commits duplicados | Para aplicar fix a ramas en desarrollo |
| **Rebase** | Historial lineal limpio | Reescribe historia, riesgoso | Solo en ramas privadas |

### Verificación del Fix
1. **Testing en hotfix branch**: ✅ Función dividir corregida
2. **Testing en main**: ✅ Producción funcional
3. **Testing en development branch**: ✅ Fix aplicado + nuevas features funcionan

## Lecciones Aprendidas

### Buenas Prácticas Confirmadas
- **Hotfix inmediato**: Error crítico requiere rama dedicada
- **Testing exhaustivo**: Probar en todas las ramas afectadas
- **Documentación clara**: Commits descriptivos facilitan seguimiento
- **Integración controlada**: Cherry-pick evita contaminar desarrollo

### Mejoras para el Futuro
- Implementar tests automatizados para prevenir regresiones
- Considerar CI/CD para detección temprana de errores
- Establecer proceso de code review más riguroso

## Conclusión General
Esta implementación demuestra:
- Uso correcto de branching strategy (GitFlow)
- Gestión efectiva de hotfixes críticos
- Commits atómicos y bien documentados
- Separación de responsabilidades
- Resolución adecuada de conflictos
- Buenas prácticas de integración de código