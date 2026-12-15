#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add (+)       adição
 *   subtract (-)  subtração
 *   multiply (*)  multiplicação
 *   divide (/)    divisão (divisão por zero retorna erro)
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Ex.: node src/calculator.js add 2 3
 */

const operations = {
  // Adição
  add: (a, b) => a + b,
  // Subtração
  subtract: (a, b) => a - b,
  // Multiplicação
  multiply: (a, b) => a * b,
  // Divisão
  divide: (a, b) => {
    if (b === 0) {
      throw new Error('Divisão por zero não é permitida.');
    }
    return a / b;
  },
};

const aliases = { '+': 'add', '-': 'subtract', '*': 'multiply', x: 'multiply', '/': 'divide' };

function calculate(operation, a, b) {
  const name = aliases[operation] || operation;
  const fn = operations[name];
  if (!fn) {
    throw new Error(`Operação inválida: "${operation}". Use: add, subtract, multiply, divide.`);
  }
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('Os operandos devem ser números válidos.');
  }
  return fn(a, b);
}

function main(argv) {
  const [operation, x, y] = argv;
  if (argv.length !== 3) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide> <n1> <n2>');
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
