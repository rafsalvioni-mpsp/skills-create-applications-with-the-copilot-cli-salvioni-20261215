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

describe('entradas inválidas', () => {
  test('operação desconhecida', () => {
    expect(() => calculate('power', 2, 3)).toThrow('Operação inválida');
  });
  test('operando NaN', () => {
    expect(() => calculate('addition', NaN, 1)).toThrow('números válidos');
  });
  test('operando Infinity', () => {
    expect(() => calculate('addition', Infinity, 1)).toThrow('números válidos');
  });
});
