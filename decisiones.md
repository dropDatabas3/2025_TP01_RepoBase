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

## Conclusión
Esta implementación demuestra:
- Uso correcto de branching strategy
- Commits atómicos y bien documentados
- Separación de responsabilidades
- Buenas prácticas de desarrollo