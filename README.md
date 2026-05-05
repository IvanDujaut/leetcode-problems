# LeetCode — TypeScript

Soluciones a problemas de LeetCode en TypeScript, con tests en Jest y notas por problema.

## Setup

```bash
npm install
npm test                # corre todos los tests
npm run test:watch      # modo watch mientras programás
npx jest 0001           # corre solo los tests cuyo path matchea "0001"
```

## Estructura

```
src/
  0001-two-sum/
    README.md           ← enunciado, enfoque, complejidad, trampas
    solution.ts         ← solución final
    solution.test.ts    ← tests con casos borde
patterns/
  sliding-window.md     ← notas propias por patrón
templates/
  problem-template/     ← copiar-pegar para empezar un problema nuevo
```

## Cómo empezar un problema nuevo

```bash
cp -r templates/problem-template src/XXXX-nombre-problema
```

Luego:
1. Llenar el README con el enunciado y un primer enfoque (aunque sea brute force).
2. Implementar en `solution.ts`.
3. Escribir tests **antes** de optimizar — fija el contrato.
4. Iterar hasta el enfoque óptimo. Documentar complejidad final.
5. Si descubriste un patrón nuevo, agregar entrada en `patterns/`.

## Progreso

| #    | Problema  | Dificultad | Patrón   | Estado |
| ---- | --------- | ---------- | -------- | ------ |
| 0001 | Two Sum   | Easy       | Hash Map | ✅     |

## Patrones cubiertos

- [Sliding Window](patterns/sliding-window.md)
