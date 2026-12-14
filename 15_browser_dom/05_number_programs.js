// The original number programs, in the browser
// The same modules run in Node and in the browser. Code inside
// `if (import.meta.main)` is skipped here because import.meta.main is
// undefined in browsers.

import { isArmstrong } from '../05_number_programs/01_armstrong.js';
import { isPrime, smallestFactor } from '../05_number_programs/02_prime.js';
import { factors } from '../05_number_programs/03_factors.js';
import { fibonacci } from '../05_number_programs/04_fibonacci.js';
import { factorial } from '../05_number_programs/05_factorial.js';
import { reverseDigits, sumOfDigits } from '../05_number_programs/07_digits.js';

const programs = {
  armstrong: (n) => `${n} is ${isArmstrong(n) ? '' : 'not '}an Armstrong number`,
  prime: (n) => (isPrime(n) ? `${n} is prime` : `${n} is not prime (smallest factor ${smallestFactor(n)})`),
  factors: (n) => factors(n).join(', '),
  fibonacci: (n) => fibonacci(Math.min(n, 80)).join(', '),
  factorial: (n) => `${n}! = ${factorial(Math.min(n, 500))}`,
  digits: (n) => `sum of digits ${sumOfDigits(n)}, reversed ${reverseDigits(n)}`,
};

document.querySelector('#calc').addEventListener('submit', (event) => {
  event.preventDefault();
  const n = Math.trunc(Number(document.querySelector('#n').value));
  const program = document.querySelector('#program').value;
  document.querySelector('#result').textContent = programs[program](n);
});
