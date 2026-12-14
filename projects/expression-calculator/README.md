# Expression calculator

A calculator that parses expressions properly instead of calling `eval`. It is the classic pipeline that compilers use, small enough to read in one sitting:

1. **Tokenizer** turns `2 * (x + 1)` into numbers, names and operators, recording each token's position for error messages.
2. **Pratt parser** builds a syntax tree using binding powers, which handles precedence (`*` before `+`), right-associative `^`, unary minus and postfix `!` in a few lines each.
3. **Evaluator** walks the tree with an environment for variables.

```text
$ node projects/expression-calculator/cli.js
Expression calculator. Type :help for help, :quit to exit.
calc> r = 3
3
calc> area = pi * r^2
28.2743338823
calc> 5!/(2*3)
20
calc> 2 * (1 +
error: unexpected end of input at position 9
```

One-shot use and a look at the tree:

```bash
node projects/expression-calculator/cli.js "sqrt(2) * 10"     # 14.1421356237
node projects/expression-calculator/cli.js --ast "1 + 2 * 3"  # (1 + (2 * 3))
```

## Supported syntax

| | |
| --- | --- |
| Operators | `+ - * / % ^` and postfix `!`, with `^` right-associative (`2^3^2 = 512`) and `-2^2 = -4` |
| Variables | `x = 5`, chained `a = b = 1`; the REPL stores the last result in `ans` |
| Constants | `pi`, `e` |
| Functions | `sqrt sin cos tan abs ln log(x, base=10) min max round(x, places) floor ceil` |

## Files

- `calculator.js`: `tokenize`, `parse`, `evaluate`, `show` (prints the tree with parentheses) and `calculate`
- `cli.js`: REPL built on `node:readline/promises`
- `test/calculator.test.js`: precedence, functions, variables and every error message

## Ideas for extending it

- Add comparison operators and a ternary `a ? b : c`.
- Let users define functions: `f(x) = x^2 + 1`.
- Compile the tree to a JavaScript closure once, then evaluate it many times for plotting.
