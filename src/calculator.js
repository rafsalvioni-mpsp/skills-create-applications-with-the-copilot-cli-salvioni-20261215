#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   addition (+)       adição
 *   subtraction (-)  subtração
 *   multiplication (*)  multiplicação
 *   division (/)    divisão (divisão por zero retorna erro)
 *   modulo (%)           resto da divisão (módulo por zero retorna erro)
 *   power (^)            potenciação (base elevada ao expoente)
 *   squareRoot           raiz quadrada (número negativo retorna erro)
 *
 * Uso: node src/calculator.js <operação> <número1> [número2]
 * Ex.: node src/calculator.js addition 2 3
 *      node src/calculator.js squareRoot 16   (recebe apenas um operando)
 */

const operations = {
  // Adição
  addition: (a, b) => a + b,
  // Subtração
  subtraction: (a, b) => a - b,
  // Multiplicação
  multiplication: (a, b) => a * b,
  // Divisão
  division: (a, b) => {
    if (b === 0) {
      throw new Error('Divisão por zero não é permitida.');
    }
    return a / b;
  },
  // Resto da divisão de a por b
  modulo: (a, b) => {
    if (b === 0) {
      throw new Error('Módulo por zero não é permitido.');
    }
    return a % b;
  },
  // Base elevada ao expoente
  power: (base, exponent) => Math.pow(base, exponent),
  // Raiz quadrada de n
  squareRoot: (n) => {
    if (n < 0) {
      throw new Error('Não é possível calcular a raiz quadrada de um número negativo.');
    }
    return Math.sqrt(n);
  },
};

const unaryOperations = new Set(['squareRoot']);

const aliases = { '+': 'addition', '-': 'subtraction', '*': 'multiplication', x: 'multiplication', '/': 'division', '%': 'modulo', '^': 'power' };

function calculate(operation, a, b) {
  const name = aliases[operation] || operation;
  const fn = operations[name];
  if (!fn) {
    throw new Error(`Operação inválida: "${operation}". Use: addition, subtraction, multiplication, division, modulo, power, squareRoot.`);
  }
  const operands = unaryOperations.has(name) ? [a] : [a, b];
  if (!operands.every(Number.isFinite)) {
    throw new Error('Os operandos devem ser números válidos.');
  }
  return fn(a, b);
}

function main(argv) {
  const [operation, x, y] = argv;
  const expected = unaryOperations.has(aliases[operation] || operation) ? 2 : 3;
  if (argv.length !== expected) {
    console.error('Uso: node src/calculator.js <addition|subtraction|multiplication|division|modulo|power> <n1> <n2>');
    console.error('     node src/calculator.js squareRoot <n>');
    process.exit(1);
  }
  try {
    console.log(calculate(operation, Number(x), Number(y)));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { calculate };
