import { sum } from './hello';

describe('Pruebas para el módulo hello', () => {
    test('suma de 1 + 2 debe ser 3', () => {
        expect(sum(1, 2)).toBe(3);
    });
});