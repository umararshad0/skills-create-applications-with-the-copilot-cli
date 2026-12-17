"use strict";

// Basic arithmetic: addition
function addition(a, b) {
  return a + b;
}

// Basic arithmetic: subtraction
function subtraction(a, b) {
  return a - b;
}

// Basic arithmetic: multiplication
function multiplication(a, b) {
  return a * b;
}

// Basic arithmetic: division
function division(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

// Expanded arithmetic: modulo
function modulo(a, b) {
  if (b === 0) {
    throw new Error("Cannot calculate modulo by zero");
  }
  return a % b;
}

// Expanded arithmetic: power (exponentiation)
function power(base, exponent) {
  return base ** exponent;
}

// Expanded arithmetic: square root
function squareRoot(n) {
  if (n < 0) {
    throw new RangeError("Cannot calculate the square root of a negative number");
  }
  return Math.sqrt(n);
}

module.exports = {
  addition,
  subtraction,
  multiplication,
  division,
  modulo,
  power,
  squareRoot,
};
