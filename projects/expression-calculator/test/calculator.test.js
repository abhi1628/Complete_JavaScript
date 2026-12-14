import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculate, parse, tokenize, show, formatNumber, CalcError } from '../calculator.js';

const astOf = (s) => show(parse(tokenize(s)));

describe('precedence and associativity', () => {
  const cases = [
    ['1 + 2 * 3', 7],
    ['(1 + 2) * 3', 9],
    ['2 ^ 3 ^ 2', 512],
    ['-2 ^ 2', -4],
    ['10 - 4 - 3', 3],
    ['100 / 10 / 5', 2],
    ['3! + 1', 7],
    ['2 * -3', -6],
    ['7 % 4', 3],
    ['1.5e3 + .5', 1500.5],
  ];
  for (const [expr, expected] of cases) {
    it(`${expr} = ${expected}`, () => assert.equal(calculate(expr), expected));
  }

  it('builds the expected tree', () => {
    assert.equal(astOf('1 + 2 * 3 ^ 2'), '(1 + (2 * (3 ^ 2)))');
    assert.equal(astOf('-x!'), '(-(x!))');
  });
});

describe('functions, constants and variables', () => {
  it('calls functions with several arguments', () => {
    assert.equal(calculate('max(3, 9, 4) + min(2, 1)'), 10);
    assert.equal(calculate('round(pi, 2)'), 3.14);
    assert.equal(calculate('log(8, 2)'), 3);
  });

  it('keeps variables between calls through the environment', () => {
    const env = new Map();
    calculate('r = 2', env);
    assert.equal(formatNumber(calculate('area = pi * r ^ 2', env)), '12.5663706144');
    assert.equal(env.get('r'), 2);
    assert.equal(calculate('a = b = 4', env), 4);
    assert.equal(env.get('a'), 4);
  });
});

describe('errors', () => {
  const bad = [
    ['1 +', /unexpected end of input/],
    ['2 * (3 + 4', /expected '\)'/],
    ['4 $ 2', /unexpected character '\$' at position 3/],
    ['nope + 1', /unknown variable 'nope'/],
    ['foo(1)', /unknown function 'foo'/],
    ['1 / 0', /division by zero/],
    ['2.5!', /factorial needs a non-negative integer/],
    ['3 = 4', /can only assign to a variable/],
    ['pi = 3', /cannot reassign constant/],
    ['1 2', /unexpected '2'/],
  ];
  for (const [expr, message] of bad) {
    it(`rejects ${JSON.stringify(expr)}`, () => {
      assert.throws(() => calculate(expr), (err) => err instanceof CalcError && message.test(err.message));
    });
  }
});

describe('formatNumber', () => {
  it('hides floating point noise', () => assert.equal(formatNumber(calculate('0.1 + 0.2')), '0.3'));
  it('prints integers plainly', () => assert.equal(formatNumber(1e6), '1000000'));
});
