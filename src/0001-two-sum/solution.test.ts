import { twoSum } from './solution';

describe('twoSum', () => {
  it('encuentra los índices que suman el target', () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });

  it('funciona con números no consecutivos', () => {
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
  });

  it('funciona con duplicados', () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1]);
  });

  it('devuelve array vacío si no hay solución', () => {
    expect(twoSum([1, 2, 3], 100)).toEqual([]);
  });
});
