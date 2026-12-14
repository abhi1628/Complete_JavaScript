// Expression calculator: tokenizer, Pratt parser and evaluator.
//
//   tokenize('2 * (x + 1)')  -> [{type: 'number', value: 2}, ...]
//   parse(tokens)            -> AST, e.g. {type: 'binary', op: '*', left, right}
//   evaluate(ast, env)       -> number
//
// Supports + - * / % ^ (right-associative), unary minus, factorial (!),
// parentheses, variables, assignment (x = 3), constants (pi, e) and
// functions (sqrt, sin, cos, tan, log, ln, abs, min, max, round, floor, ceil).

export class CalcError extends Error {
  constructor(message, position) {
    super(position === undefined ? message : `${message} at position ${position + 1}`);
    this.name = 'CalcError';
    this.position = position;
  }
}

const OPERATORS = new Set(['+', '-', '*', '/', '%', '^', '!', '(', ')', ',', '=']);

export function tokenize(source) {
  const tokens = [];
  let i = 0;
  while (i < source.length) {
    const ch = source[i];
    if (/\s/.test(ch)) {
      i++;
    } else if (/[0-9.]/.test(ch)) {
      const m = /^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(source.slice(i));
      if (!m) throw new CalcError(`invalid number`, i);
      tokens.push({ type: 'number', value: Number(m[0]), pos: i });
      i += m[0].length;
    } else if (/[a-z_]/i.test(ch)) {
      const name = /^[a-z_][a-z0-9_]*/i.exec(source.slice(i))[0];
      tokens.push({ type: 'name', value: name, pos: i });
      i += name.length;
    } else if (OPERATORS.has(ch)) {
      tokens.push({ type: 'op', value: ch, pos: i });
      i++;
    } else {
      throw new CalcError(`unexpected character '${ch}'`, i);
    }
  }
  tokens.push({ type: 'end', value: null, pos: source.length });
  return tokens;
}

// Binding powers: higher binds tighter.
const INFIX = {
  '=': { lbp: 1, rbp: 0 }, // right-associative assignment
  '+': { lbp: 10, rbp: 11 },
  '-': { lbp: 10, rbp: 11 },
  '*': { lbp: 20, rbp: 21 },
  '/': { lbp: 20, rbp: 21 },
  '%': { lbp: 20, rbp: 21 },
  '^': { lbp: 31, rbp: 30 }, // right-associative: 2^3^2 = 2^9
};
const PREFIX_BP = 25; // -2^2 = -(2^2), like most calculators
const POSTFIX_BP = 40; // factorial

export function parse(tokens) {
  let index = 0;
  const peek = () => tokens[index];
  const next = () => tokens[index++];
  const expect = (value) => {
    const t = next();
    if (t.value !== value) throw new CalcError(`expected '${value}'`, t.pos);
    return t;
  };

  function expression(minBp) {
    let t = next();
    let left;
    if (t.type === 'number') left = { type: 'number', value: t.value };
    else if (t.type === 'name') {
      if (peek().value === '(') {
        next();
        const args = [];
        if (peek().value !== ')') {
          do args.push(expression(0));
          while (peek().value === ',' && next());
        }
        expect(')');
        left = { type: 'call', name: t.value, args, pos: t.pos };
      } else left = { type: 'variable', name: t.value, pos: t.pos };
    } else if (t.value === '(') {
      left = expression(0);
      expect(')');
    } else if (t.value === '-' || t.value === '+') {
      left = { type: 'unary', op: t.value, operand: expression(PREFIX_BP) };
    } else {
      throw new CalcError(t.type === 'end' ? 'unexpected end of input' : `unexpected '${t.value}'`, t.pos);
    }

    for (;;) {
      t = peek();
      if (t.value === '!' && POSTFIX_BP >= minBp) {
        next();
        left = { type: 'factorial', operand: left };
        continue;
      }
      const bp = t.type === 'op' ? INFIX[t.value] : undefined;
      if (!bp || bp.lbp < minBp) break;
      next();
      if (t.value === '=') {
        if (left.type !== 'variable') throw new CalcError('can only assign to a variable', t.pos);
        left = { type: 'assign', name: left.name, value: expression(bp.rbp) };
      } else {
        left = { type: 'binary', op: t.value, left, right: expression(bp.rbp) };
      }
    }
    return left;
  }

  const ast = expression(0);
  if (peek().type !== 'end') throw new CalcError(`unexpected '${peek().value}'`, peek().pos);
  return ast;
}

export const FUNCTIONS = {
  sqrt: Math.sqrt,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  abs: Math.abs,
  ln: Math.log,
  log: (x, base = 10) => Math.log(x) / Math.log(base),
  min: Math.min,
  max: Math.max,
  round: (x, places = 0) => Math.round(x * 10 ** places) / 10 ** places,
  floor: Math.floor,
  ceil: Math.ceil,
};

export const CONSTANTS = { pi: Math.PI, e: Math.E };

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new CalcError(`factorial needs a non-negative integer, got ${n}`);
  if (n > 170) return Infinity;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

export function evaluate(node, env = new Map()) {
  switch (node.type) {
    case 'number':
      return node.value;
    case 'variable':
      if (env.has(node.name)) return env.get(node.name);
      if (node.name in CONSTANTS) return CONSTANTS[node.name];
      throw new CalcError(`unknown variable '${node.name}'`, node.pos);
    case 'assign': {
      if (node.name in CONSTANTS) throw new CalcError(`cannot reassign constant '${node.name}'`);
      const value = evaluate(node.value, env);
      env.set(node.name, value);
      return value;
    }
    case 'unary': {
      const v = evaluate(node.operand, env);
      return node.op === '-' ? -v : v;
    }
    case 'factorial':
      return factorial(evaluate(node.operand, env));
    case 'call': {
      const fn = FUNCTIONS[node.name];
      if (!fn) throw new CalcError(`unknown function '${node.name}'`, node.pos);
      return fn(...node.args.map((a) => evaluate(a, env)));
    }
    case 'binary': {
      const a = evaluate(node.left, env);
      const b = evaluate(node.right, env);
      switch (node.op) {
        case '+':
          return a + b;
        case '-':
          return a - b;
        case '*':
          return a * b;
        case '/':
          if (b === 0) throw new CalcError('division by zero');
          return a / b;
        case '%':
          return a % b;
        case '^':
          return a ** b;
      }
    }
  }
  throw new CalcError(`cannot evaluate node of type ${node.type}`);
}

// Turn an AST back into a fully parenthesised string; handy for checking precedence.
export function show(node) {
  switch (node.type) {
    case 'number':
      return String(node.value);
    case 'variable':
      return node.name;
    case 'assign':
      return `(${node.name} = ${show(node.value)})`;
    case 'unary':
      return `(${node.op}${show(node.operand)})`;
    case 'factorial':
      return `(${show(node.operand)}!)`;
    case 'call':
      return `${node.name}(${node.args.map(show).join(', ')})`;
    case 'binary':
      return `(${show(node.left)} ${node.op} ${show(node.right)})`;
  }
}

export function calculate(source, env = new Map()) {
  return evaluate(parse(tokenize(source)), env);
}

export function formatNumber(n) {
  if (!Number.isFinite(n)) return String(n);
  return Number.isInteger(n) ? String(n) : String(Number(n.toPrecision(12)));
}
