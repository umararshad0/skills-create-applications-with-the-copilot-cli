"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const {
  addition,
  subtraction,
  multiplication,
  division,
  modulo,
  power,
  squareRoot,
} = require("../calculator");

test("addition adds two numbers", () => {
  assert.equal(addition(2, 3), 5);
});

test("subtraction subtracts two numbers", () => {
  assert.equal(subtraction(10, 4), 6);
});

test("multiplication multiplies two numbers", () => {
  assert.equal(multiplication(45, 2), 90);
});

test("division divides two numbers", () => {
  assert.equal(division(20, 5), 4);
});

test("division throws for division by zero", () => {
  assert.throws(() => division(10, 0), /Cannot divide by zero/);
});

test("modulo returns the remainder", () => {
  assert.equal(modulo(5, 2), 1);
});

test("modulo throws for modulo by zero", () => {
  assert.throws(() => modulo(5, 0), /Cannot calculate modulo by zero/);
});

test("power returns base raised to the exponent", () => {
  assert.equal(power(2, 3), 8);
});

test("power handles an exponent of zero", () => {
  assert.equal(power(7, 0), 1);
});

test("square root calculates a positive square root", () => {
  assert.equal(squareRoot(16), 4);
});

test("square root of zero is zero", () => {
  assert.equal(squareRoot(0), 0);
});

test("square root throws for negative numbers", () => {
  assert.throws(
    () => squareRoot(-16),
    /Cannot calculate the square root of a negative number/,
  );
});
