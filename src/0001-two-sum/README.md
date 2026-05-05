# 0001 — Two Sum

**Dificultad:** Easy
**Patrón:** Hash Map (lookup en O(1))
**Link:** https://leetcode.com/problems/two-sum/

## Enunciado

Dado un array de enteros `nums` y un entero `target`, devolver los índices de los dos números que suman `target`.

Asumir que existe exactamente una solución y no se puede usar el mismo elemento dos veces. Se puede devolver el resultado en cualquier orden.

**Ejemplo:**
```
Input:  nums = [2, 7, 11, 15], target = 9
Output: [0, 1]   // nums[0] + nums[1] == 9
```

## Enfoque 1 — Brute force

Doble loop: para cada `i`, recorrer `j > i` y chequear `nums[i] + nums[j] === target`.

- **Tiempo:** O(n²)
- **Espacio:** O(1)

Sirve para empezar la conversación en la entrevista, pero no es lo que esperan.

## Enfoque 2 — Hash map (óptimo)

Mientras recorrés el array una sola vez, guardás cada número visto en un `Map<valor, índice>`. Para el elemento actual `nums[i]`, calculás `complement = target - nums[i]`. Si el complemento ya está en el map, encontraste la respuesta.

Clave: chequear el complemento **antes** de insertar `nums[i]`, así evitás usar el mismo índice dos veces sin necesidad de validación extra.

- **Tiempo:** O(n)
- **Espacio:** O(n)

## Trampas / casos borde

- **Duplicados:** `[3, 3]` con `target=6` → `[0, 1]`. Funciona porque chequeás antes de insertar.
- **Números negativos:** funciona igual, el hash map no distingue.
- **No hay solución:** el problema garantiza que existe una, pero la implementación devuelve `[]` defensivamente.
- **Mismo índice dos veces:** evitado por el orden chequear → insertar.

## Notas para entrevista

- Mencionar el brute force primero, luego optimizar con hash map. Demuestra proceso de pensamiento.
- Si te preguntan por variantes: ¿y si hay múltiples soluciones? ¿y si pueden repetirse índices? ¿y si el array está ordenado? (este último → two pointers, O(1) extra space).
