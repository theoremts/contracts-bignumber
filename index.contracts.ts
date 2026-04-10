import { declare, requires, ensures, positive, nonNegative, output, integer } from 'theoremts'

// ─────────────────────────────────────────────────────────────────────────────
// Theorem contracts for bignumber.js — complete API coverage
//
// Maps BigNumber methods to Z3 arithmetic so Theorem can reason about
// arbitrary-precision operations in verified code.
//
// Usage:
//   npm install -D @theoremts/contracts-bignumber
//
// Auto-discovered by Theorem, or add to theorem.config.ts:
//   contracts: ['node_modules/@theoremts/contracts-bignumber/index.contracts.ts']
// ─────────────────────────────────────────────────────────────────────────────

// ── Arithmetic ───────────────────────────────────────────────────────────────

declare(BigNumber.prototype.plus, (a: number, b: number): number => {
  ensures(output() === a + b)
})

declare(BigNumber.prototype.minus, (a: number, b: number): number => {
  ensures(output() === a - b)
})

declare(BigNumber.prototype.multipliedBy, (a: number, b: number): number => {
  ensures(output() === a * b)
})

declare(BigNumber.prototype.dividedBy, (a: number, b: number): number => {
  requires(b !== 0)
  ensures(output() === a / b)
})

declare(BigNumber.prototype.idiv, (a: number, b: number): number => {
  requires(b !== 0)
  ensures(integer(output()))
})

declare(BigNumber.prototype.modulo, (a: number, b: number): number => {
  requires(b !== 0)
})

declare(BigNumber.prototype.exponentiatedBy, (a: number, b: number): number => {
  ensures(output() === a ** b)
})

declare(BigNumber.prototype.negated, (a: number): number => {
  ensures(output() === -a)
})

declare(BigNumber.prototype.absoluteValue, (a: number): number => {
  ensures(nonNegative(output()))
  ensures(output() >= a || output() >= -a)
})

declare(BigNumber.prototype.squareRoot, (a: number): number => {
  requires(nonNegative(a))
  ensures(nonNegative(output()))
})

// ── Aliases ──────────────────────────────────────────────────────────────────

declare(BigNumber.prototype.times, (a: number, b: number): number => {
  ensures(output() === a * b)
})

declare(BigNumber.prototype.div, (a: number, b: number): number => {
  requires(b !== 0)
  ensures(output() === a / b)
})

declare(BigNumber.prototype.mod, (a: number, b: number): number => {
  requires(b !== 0)
})

declare(BigNumber.prototype.pow, (a: number, b: number): number => {
  ensures(output() === a ** b)
})

declare(BigNumber.prototype.abs, (a: number): number => {
  ensures(nonNegative(output()))
  ensures(output() >= a || output() >= -a)
})

declare(BigNumber.prototype.sqrt, (a: number): number => {
  requires(nonNegative(a))
  ensures(nonNegative(output()))
})

// ── Comparison ───────────────────────────────────────────────────────────────

declare(BigNumber.prototype.isGreaterThan, (a: number, b: number): boolean => {
  ensures(output() === (a > b))
})

declare(BigNumber.prototype.gt, (a: number, b: number): boolean => {
  ensures(output() === (a > b))
})

declare(BigNumber.prototype.isGreaterThanOrEqualTo, (a: number, b: number): boolean => {
  ensures(output() === (a >= b))
})

declare(BigNumber.prototype.gte, (a: number, b: number): boolean => {
  ensures(output() === (a >= b))
})

declare(BigNumber.prototype.isLessThan, (a: number, b: number): boolean => {
  ensures(output() === (a < b))
})

declare(BigNumber.prototype.lt, (a: number, b: number): boolean => {
  ensures(output() === (a < b))
})

declare(BigNumber.prototype.isLessThanOrEqualTo, (a: number, b: number): boolean => {
  ensures(output() === (a <= b))
})

declare(BigNumber.prototype.lte, (a: number, b: number): boolean => {
  ensures(output() === (a <= b))
})

declare(BigNumber.prototype.isEqualTo, (a: number, b: number): boolean => {
  ensures(output() === (a === b))
})

declare(BigNumber.prototype.eq, (a: number, b: number): boolean => {
  ensures(output() === (a === b))
})

declare(BigNumber.prototype.comparedTo, (a: number, b: number): number => {
  ensures(output() >= -1 && output() <= 1)
})

// ── Predicates ───────────────────────────────────────────────────────────────

declare(BigNumber.prototype.isZero, (a: number): boolean => {
  ensures(output() === (a === 0))
})

declare(BigNumber.prototype.isPositive, (a: number): boolean => {
  ensures(output() === (a > 0))
})

declare(BigNumber.prototype.isNegative, (a: number): boolean => {
  ensures(output() === (a < 0))
})

declare(BigNumber.prototype.isFinite, (a: number): boolean => {
  ensures(output() === true)
})

declare(BigNumber.prototype.isNaN, (a: number): boolean => {
  ensures(output() === false)
})

declare(BigNumber.prototype.isInteger, (a: number): boolean => {
  ensures(output() === integer(a))
})

// ── Rounding ─────────────────────────────────────────────────────────────────

declare(BigNumber.prototype.integerValue, (a: number): number => {
  ensures(integer(output()))
  ensures(output() <= a + 1)
  ensures(output() >= a - 1)
})

declare(BigNumber.prototype.decimalPlaces, (a: number): number => {
  ensures(nonNegative(output()))
  ensures(integer(output()))
})

declare(BigNumber.prototype.dp, (a: number): number => {
  ensures(nonNegative(output()))
  ensures(integer(output()))
})

declare(BigNumber.prototype.precision, (a: number): number => {
  ensures(positive(output()))
  ensures(integer(output()))
})

declare(BigNumber.prototype.sd, (a: number): number => {
  ensures(positive(output()))
  ensures(integer(output()))
})

// ── Conversion ───────────────────────────────────────────────────────────────

declare(BigNumber.prototype.toNumber, (a: number): number => {
  ensures(output() === a)
})

declare(BigNumber.prototype.toFixed, (a: number): number => {
  ensures(output() >= a - 0.5)
  ensures(output() <= a + 0.5)
})

// ── Shifting ─────────────────────────────────────────────────────────────────

declare(BigNumber.prototype.shiftedBy, (a: number, b: number): number => {
  ensures(output() === a * (10 ** b))
})

// ── Static methods ───────────────────────────────────────────────────────────

declare(BigNumber.maximum, (a: number, b: number): number => {
  ensures(output() >= a)
  ensures(output() >= b)
  ensures(output() === a || output() === b)
})

declare(BigNumber.max, (a: number, b: number): number => {
  ensures(output() >= a)
  ensures(output() >= b)
  ensures(output() === a || output() === b)
})

declare(BigNumber.minimum, (a: number, b: number): number => {
  ensures(output() <= a)
  ensures(output() <= b)
  ensures(output() === a || output() === b)
})

declare(BigNumber.min, (a: number, b: number): number => {
  ensures(output() <= a)
  ensures(output() <= b)
  ensures(output() === a || output() === b)
})

declare(BigNumber.sum, (a: number, b: number): number => {
  ensures(output() === a + b)
})

declare(BigNumber.random, (): number => {
  ensures(nonNegative(output()))
  ensures(output() < 1)
})
