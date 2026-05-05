# Sliding Window

## Cuándo usarlo

Cuando el problema pide algo sobre **subarrays / substrings contiguos** y la respuesta a la ventana `[i..j]` se puede actualizar en O(1) al mover los bordes.

Señales:
- "Subarray más largo / más corto que cumple X"
- "Substring sin caracteres repetidos"
- "Suma máxima de k elementos consecutivos"
- "Cantidad de subarrays con suma ≤ K"

Si la respuesta de la ventana **no** se puede mantener incrementalmente (ej: necesita re-ordenar), sliding window no aplica directo.

## Dos variantes

### 1. Ventana de tamaño fijo

Sabés el tamaño `k` desde el inicio. Avanzás `right`, cuando la ventana llega a `k` empezás a avanzar `left` también (1 paso por iteración).

```ts
function maxSumOfK(nums: number[], k: number): number {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];

  let max = sum;
  for (let right = k; right < nums.length; right++) {
    sum += nums[right] - nums[right - k];
    max = Math.max(max, sum);
  }
  return max;
}
```

### 2. Ventana de tamaño variable

`left` solo avanza cuando la ventana **deja de cumplir** la condición. La ventana crece por defecto, se contrae solo cuando es necesario.

```ts
function longestUnique(s: string): number {
  const seen = new Map<string, number>();
  let left = 0, best = 0;

  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (seen.has(c) && seen.get(c)! >= left) {
      left = seen.get(c)! + 1;       // contraer
    }
    seen.set(c, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

## Trampas comunes

- **Off-by-one en el tamaño:** la ventana `[left..right]` inclusive tiene tamaño `right - left + 1`, no `right - left`.
- **No resetear estado al contraer:** si trackés un map de frecuencias, decrementá al avanzar `left`, y borrá la key si llega a 0.
- **Confundir "subarray contiguo" con "subset":** sliding window solo sirve para contiguos. Para subset/subsequence hace falta DP o backtracking.
- **Ordenar el input rompe el patrón:** la mayoría de problemas de sliding window dependen del orden original.

## Problemas resueltos con este patrón

- (ninguno todavía — agregar acá a medida que los resuelvas)
