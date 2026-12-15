const { calculate } = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(calculate('addition', 2, 3)).toBe(5));
  test('negativos', () => expect(calculate('addition', -2, -3)).toBe(-5));
  test('com zero', () => expect(calculate('addition', 0, 7)).toBe(7));
  test('decimais', () => expect(calculate('addition', 0.5, 0.25)).toBe(0.75));
  test('alias +', () => expect(calculate('+', 2, 3)).toBe(5));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(calculate('subtraction', 10, 4)).toBe(6));
  test('resultado negativo', () => expect(calculate('subtraction', 4, 10)).toBe(-6));
  test('com zero', () => expect(calculate('subtraction', 5, 0)).toBe(5));
  test('alias -', () => expect(calculate('-', 10, 4)).toBe(6));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(calculate('multiplication', 45, 2)).toBe(90));
  test('por zero', () => expect(calculate('multiplication', 9, 0)).toBe(0));
  test('sinais negativos', () => expect(calculate('multiplication', -3, -4)).toBe(12));
  test('decimais', () => expect(calculate('multiplication', 1.5, 2)).toBe(3));
  test('aliases * e x', () => {
    expect(calculate('*', 45, 2)).toBe(90);
    expect(calculate('x', 45, 2)).toBe(90);
  });
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(calculate('division', 20, 5)).toBe(4));
  test('resultado decimal', () => expect(calculate('division', 1, 4)).toBe(0.25));
  test('zero dividido por número', () => expect(calculate('division', 0, 5)).toBe(0));
  test('negativos', () => expect(calculate('division', -10, 2)).toBe(-5));
  test('alias /', () => expect(calculate('/', 20, 5)).toBe(4));
  test('divisão por zero lança erro', () => {
    expect(() => calculate('division', 5, 0)).toThrow('Divisão por zero');
  });
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(calculate('modulo', 5, 2)).toBe(1));
  test('dividendo menor que divisor', () => expect(calculate('modulo', 2, 5)).toBe(2));
  test('decimais', () => expect(calculate('modulo', 5.5, 2)).toBe(1.5));
  test('divisor negativo', () => expect(calculate('modulo', 7, -3)).toBe(1));
  test('10 % 3 = 1', () => expect(calculate('modulo', 10, 3)).toBe(1));
  test('divisível', () => expect(calculate('modulo', 10, 5)).toBe(0));
  test('negativo', () => expect(calculate('modulo', -7, 3)).toBe(-1));
  test('alias %', () => expect(calculate('%', 10, 3)).toBe(1));
  test('módulo por zero lança erro', () => {
    expect(() => calculate('modulo', 5, 0)).toThrow('Módulo por zero');
  });
});

describe('power', () => {
  test('2 ^ 3 = 8', () => expect(calculate('power', 2, 3)).toBe(8));
  test('base zero', () => expect(calculate('power', 0, 5)).toBe(0));
  test('zero elevado a zero', () => expect(calculate('power', 0, 0)).toBe(1));
  test('base negativa', () => expect(calculate('power', -2, 3)).toBe(-8));
  test('expoente fracionário', () => expect(calculate('power', 9, 0.5)).toBe(3));
  test('2 ^ 8 = 256', () => expect(calculate('power', 2, 8)).toBe(256));
  test('expoente zero', () => expect(calculate('power', 5, 0)).toBe(1));
  test('expoente negativo', () => expect(calculate('power', 2, -1)).toBe(0.5));
  test('alias ^', () => expect(calculate('^', 3, 2)).toBe(9));
});

describe('squareRoot', () => {
  test('√16 = 4 (nome squareRoot)', () => expect(calculate('squareRoot', 16)).toBe(4));
  test('raiz de 1', () => expect(calculate('squareRoot', 1)).toBe(1));
  test('raiz não exata', () => expect(calculate('squareRoot', 2)).toBeCloseTo(1.41421356, 6));
  test('número negativo grande lança erro', () => {
    expect(() => calculate('squareRoot', -1e9)).toThrow('número negativo');
  });
  test('operando inválido lança erro', () => {
    expect(() => calculate('squareRoot', NaN)).toThrow('números válidos');
  });
  test('raiz de 16 = 4', () => expect(calculate('squareRoot', 16)).toBe(4));
  test('raiz de 0', () => expect(calculate('squareRoot', 0)).toBe(0));
  test('decimal', () => expect(calculate('squareRoot', 2.25)).toBe(1.5));
  test('número negativo lança erro', () => {
    expect(() => calculate('squareRoot', -4)).toThrow('número negativo');
  });
});

describe('entradas inválidas', () => {
  test('operação desconhecida', () => {
    expect(() => calculate('cube', 2, 3)).toThrow('Operação inválida');
  });
  test('operando NaN', () => {
    expect(() => calculate('addition', NaN, 1)).toThrow('números válidos');
  });
  test('operando Infinity', () => {
    expect(() => calculate('addition', Infinity, 1)).toThrow('números válidos');
  });
});
