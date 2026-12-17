#!/usr/bin/env node

"use strict";

const calculator = require("./calculator");

const [, , operation, firstValue, secondValue] = process.argv;

const operations = {
  add: calculator.addition,
  subtract: calculator.subtraction,
  multiply: calculator.multiplication,
  divide: calculator.division,
  modulo: calculator.modulo,
  power: calculator.power,
  sqrt: calculator.squareRoot,
};

if (!operation) {
  console.error("Usage: calculator <operation> <number> [number]");
  console.error("Operations: add, subtract, multiply, divide, modulo, power, sqrt");
  process.exitCode = 1;
} else if (!operations[operation]) {
  console.error(`Unknown operation: ${operation}`);
  process.exitCode = 1;
} else {
  try {
    const first = Number(firstValue);
    if (operation === "sqrt") {
      console.log(calculator.squareRoot(first));
    } else {
      const second = Number(secondValue);
      console.log(operations[operation](first, second));
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
