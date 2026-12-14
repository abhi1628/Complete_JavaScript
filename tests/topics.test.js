// Unit tests for the functions exported by the lesson scripts.
// Each lesson only runs its demo under `if (import.meta.main)`, so importing
// it here just loads the functions.

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { swap } from '../01_basics/06_swap.js';
import { toNumber } from '../01_basics/04_type_conversion.js';
import { parity } from '../02_control_flow/01_even_odd.js';
import { sign } from '../02_control_flow/02_sign_of_number.js';
import { largestOfThree } from '../02_control_flow/03_largest_of_three.js';
import { isLeapYear } from '../02_control_flow/04_leap_year.js';
import { grade } from '../02_control_flow/05_switch_grades.js';
import { sumUntilNegative, sumOfPositives } from '../03_loops/03_sum_until_negative.js';
import { pyramid, floyd } from '../03_loops/05_patterns.js';
import { makeCounter, once } from '../04_functions/03_closures.js';
import { hanoi, flatten, power } from '../04_functions/04_recursion.js';
import { pipe, memoize } from '../04_functions/05_higher_order.js';
import { isArmstrong, armstrongNumbersUpTo } from '../05_number_programs/01_armstrong.js';
import { isPrime, sieve } from '../05_number_programs/02_prime.js';
import { factors, primeFactors } from '../05_number_programs/03_factors.js';
import { fibonacci, nthFibonacci } from '../05_number_programs/04_fibonacci.js';
import { factorial } from '../05_number_programs/05_factorial.js';
import { gcd, lcm } from '../05_number_programs/06_gcd_lcm.js';
import { reverseDigits, sumOfDigits, digitalRoot } from '../05_number_programs/07_digits.js';
import { toBinary, countSetBits } from '../05_number_programs/08_number_bases.js';
import { isPalindrome, isPhrasePalindrome } from '../06_strings/01_palindrome.js';
import { isAnagram, titleCase, wordFrequency } from '../06_strings/03_word_tools.js';
import { parseDate, maskEmail } from '../06_strings/04_regex.js';
import { caesar, rleEncode, rleDecode } from '../06_strings/05_caesar_cipher.js';
import { reverseCopy, splitByIndexParity } from '../07_arrays/03_reverse_and_split.js';
import { sum, orders, revenueByCustomer } from '../07_arrays/04_map_filter_reduce.js';
import { groupCount } from '../08_objects/03_map_and_set.js';
import { BankAccount } from '../09_classes/01_classes.js';
import { Circle, Square, Shape } from '../09_classes/02_inheritance.js';
import { validateUser } from '../10_error_handling/02_custom_errors.js';
import { parseAge } from '../10_error_handling/03_result_pattern.js';
import { mapLimit } from '../11_async/05_concurrency_limit.js';
import { withTimeout } from '../11_async/03_promise_combinators.js';
import { collect, upperCase } from '../12_modules_and_node/05_streams.js';
import { parse as parseCli } from '../12_modules_and_node/03_process_and_cli_args.js';
import { Range } from '../13_iterators_generators/01_iterators.js';
import { take, naturals, chunk } from '../13_iterators_generators/02_generators.js';
import { isBalanced, Queue } from '../16_data_structures_algorithms/01_stack_and_queue.js';
import { LinkedList } from '../16_data_structures_algorithms/02_linked_list.js';
import { binarySearch, lowerBound } from '../16_data_structures_algorithms/03_searching.js';
import { mergeSort, quickSort, insertionSort } from '../16_data_structures_algorithms/04_sorting_algorithms.js';
import { buildGraph, shortestPath } from '../16_data_structures_algorithms/05_graphs.js';
import { coinChange, editDistance, lcs } from '../16_data_structures_algorithms/06_dynamic_programming.js';
import { LRUCache } from '../16_data_structures_algorithms/07_lru_cache.js';

describe('basics and control flow', () => {
  it('swaps', () => assert.deepEqual(swap(1, 2), [2, 1]));
  it('converts numbers strictly', () => {
    assert.equal(toNumber(' 4.5 '), 4.5);
    assert.throws(() => toNumber(''), TypeError);
  });
  it('handles negative odd numbers', () => assert.equal(parity(-3), 'odd'));
  it('treats zero as zero, not negative', () => assert.equal(sign(0), 'zero'));
  it('handles ties in largestOfThree', () => {
    assert.equal(largestOfThree(5, 5, 1), 5);
    assert.equal(largestOfThree(1, 7, 7), 7);
  });
  it('knows century leap years', () => assert.deepEqual([1900, 2000, 2024, 2100].map(isLeapYear), [false, true, true, false]));
  it('grades', () => assert.deepEqual([90, 89.9, 60, 59].map(grade), ['A', 'B', 'D', 'F']));
});

describe('loops and functions', () => {
  it('sums until a stop value', () => {
    assert.equal(sumUntilNegative([4, 8, 15, -1, 99]), 27);
    assert.equal(sumUntilNegative([]), 0);
    assert.equal(sumOfPositives([3, 0, 5]), 3);
  });
  it('draws patterns', () => {
    assert.deepEqual(pyramid(2), [' *', '***']);
    assert.deepEqual(floyd(3), ['1', '2 3', '4 5 6']);
  });
  it('keeps closure state per counter', () => {
    const a = makeCounter();
    const b = makeCounter(10);
    a.increment();
    assert.equal(a.value(), 1);
    assert.equal(b.value(), 10);
  });
  it('runs once() only once', () => {
    let n = 0;
    const f = once(() => ++n);
    f();
    f();
    assert.equal(n, 1);
  });
  it('recurses', () => {
    assert.equal(hanoi(4).length, 15);
    assert.deepEqual(flatten([1, [2, [3]]]), [1, 2, 3]);
    assert.equal(power(3, 13), 3 ** 13);
  });
  it('pipes and memoizes', () => {
    assert.equal(pipe((x) => x + 1, (x) => x * 3)(2), 9);
    let calls = 0;
    const sq = memoize((x) => (calls++, x * x));
    sq(4);
    sq(4);
    assert.equal(calls, 1);
  });
});

describe('number programs (original bugs stay fixed)', () => {
  it('finds Armstrong numbers of any length', () => {
    assert.ok(isArmstrong(153) && isArmstrong(9474) && !isArmstrong(100));
    assert.deepEqual(armstrongNumbersUpTo(500).filter((n) => n > 9), [153, 370, 371, 407]);
  });
  it('does not call even numbers prime', () => {
    assert.deepEqual([4, 6, 8, 9, 15].map(isPrime), [false, false, false, false, false]);
    assert.deepEqual([2, 3, 5, 97, 7919].map(isPrime), [true, true, true, true, true]);
    assert.equal(sieve(100).length, 25);
  });
  it('factors', () => {
    assert.deepEqual(factors(36), [1, 2, 3, 4, 6, 9, 12, 18, 36]);
    assert.deepEqual(primeFactors(97 * 89 * 4), [2, 2, 89, 97]);
  });
  it('fibonacci', () => {
    assert.deepEqual(fibonacci(7), [0, 1, 1, 2, 3, 5, 8]);
    assert.equal(nthFibonacci(90), 2880067194370816120n);
  });
  it('factorial is exact with BigInt', () => {
    assert.equal(factorial(0), 1n);
    assert.equal(factorial(25), 15511210043330985984000000n);
    assert.throws(() => factorial(-1), RangeError);
  });
  it('gcd and lcm', () => {
    assert.equal(gcd(48, 180), 12);
    assert.equal(lcm(21, 6), 42);
    assert.equal(lcm(999_983, 1_000_003), 999_983 * 1_000_003); // instant, unlike the original loop
  });
  it('digits', () => {
    assert.equal(reverseDigits(1200), 21);
    assert.equal(reverseDigits(-123), -321);
    assert.equal(sumOfDigits(98765), 35);
    assert.equal(digitalRoot(0), 0);
    assert.equal(digitalRoot(98765), 8);
  });
  it('binary', () => {
    assert.equal(toBinary(10), '1010');
    assert.equal(countSetBits(255), 8);
  });
});

describe('strings and arrays', () => {
  it('palindromes', () => {
    assert.equal(isPalindrome('Madam', { caseSensitive: true }), false);
    assert.equal(isPalindrome('Madam'), true);
    assert.equal(isPhrasePalindrome('A man, a plan, a canal: Panama'), true);
  });
  it('word tools', () => {
    assert.ok(isAnagram('Dormitory', 'dirty room'));
    assert.equal(titleCase('hello wORLD'), 'Hello World');
    assert.deepEqual(wordFrequency('b a b')[0], ['b', 2]);
  });
  it('regex helpers', () => {
    assert.deepEqual(parseDate('2026-02-03'), { year: 2026, month: 2, day: 3 });
    assert.equal(maskEmail('abc@x.io'), 'a**@x.io');
  });
  it('ciphers round-trip', () => {
    assert.equal(caesar(caesar('Hello, World', 29), -29), 'Hello, World');
    assert.equal(rleDecode(rleEncode('wwwwbbbw')), 'wwwwbbbw');
  });
  it('arrays', () => {
    assert.deepEqual(reverseCopy([1, 2, 3]), [3, 2, 1]);
    assert.deepEqual(splitByIndexParity(['a', 'b', 'c']), { even: ['a', 'c'], odd: ['b'] });
    assert.equal(sum([1, 2, 3, 4, 15, 10]), 35);
    assert.deepEqual(revenueByCustomer(orders), { Asha: 87500, Meera: 2400 });
    assert.equal(groupCount('abca').get('a'), 2);
  });
});

describe('classes and errors', () => {
  it('bank account keeps its balance private', () => {
    const a = new BankAccount('x', 100);
    assert.equal(a.balance, 100);
    assert.throws(() => a.withdraw(500), /insufficient/);
    assert.equal(Object.keys(a).includes('balance'), false);
  });
  it('shapes', () => {
    assert.equal(new Square(3).area(), 9);
    assert.ok(Math.abs(new Circle(1).area() - Math.PI) < 1e-12);
    assert.throws(() => new Shape('x'), TypeError);
  });
  it('collects every validation error', () => {
    assert.throws(
      () => validateUser({}),
      (err) => err instanceof AggregateError && err.errors.length === 3,
    );
  });
  it('result objects', () => {
    assert.deepEqual(parseAge('40'), { ok: true, value: 40 });
    assert.equal(parseAge('x').ok, false);
  });
});

describe('async, node and iterators', () => {
  it('mapLimit keeps order', async () => {
    const out = await mapLimit([30, 10, 20], 2, (ms) => new Promise((r) => setTimeout(r, ms, ms)));
    assert.deepEqual(out, [30, 10, 20]);
  });
  it('withTimeout rejects slow promises', async () => {
    await assert.rejects(withTimeout(new Promise(() => {}), 10), /timed out/);
    assert.equal(await withTimeout(Promise.resolve(1), 10), 1);
  });
  it('streams', async () => assert.equal(await collect(['a', 'b'], upperCase()), 'AB'));
  it('parses CLI flags', () => {
    assert.deepEqual(parseCli(['-n', 'Asha', '--times', '2', 'x']), { name: 'Asha', times: 2, shout: false, positionals: ['x'] });
  });
  it('iterators and generators', () => {
    assert.deepEqual([...new Range(1, 8, 3)], [1, 4, 7]);
    assert.deepEqual([...take(naturals(5), 3)], [5, 6, 7]);
    assert.deepEqual([...take(naturals(), 0)], []);
    assert.deepEqual([...chunk([1, 2, 3, 4, 5], 2)], [[1, 2], [3, 4], [5]]);
  });
});

describe('data structures and algorithms', () => {
  it('stack and queue', () => {
    assert.ok(isBalanced('a(b[c]{d})') && !isBalanced('(]'));
    const q = new Queue();
    for (let i = 0; i < 3000; i++) q.enqueue(i);
    for (let i = 0; i < 2500; i++) assert.equal(q.dequeue(), i);
    assert.equal(q.size, 500);
  });
  it('linked list', () => {
    const l = LinkedList.from([1, 2, 3]);
    assert.ok(l.remove(1));
    assert.equal(l.remove(42), false);
    assert.deepEqual([...l.reverse()], [3, 2]);
  });
  it('searching', () => {
    const a = [1, 3, 5, 7, 9];
    assert.equal(binarySearch(a, 7), 3);
    assert.equal(binarySearch(a, 4), -1);
    assert.equal(lowerBound(a, 4), 2);
    assert.equal(binarySearch([], 1), -1);
  });
  it('sorting algorithms agree with Array.prototype.sort', () => {
    const data = Array.from({ length: 200 }, (_, i) => (i * 37) % 101);
    const expected = data.toSorted((x, y) => x - y);
    for (const fn of [mergeSort, quickSort, insertionSort]) assert.deepEqual(fn(data), expected);
  });
  it('dijkstra', () => {
    const g = buildGraph([['a', 'b', 1], ['b', 'c', 1], ['a', 'c', 5]]);
    assert.deepEqual(shortestPath(g, 'a', 'c'), { distance: 2, path: ['a', 'b', 'c'] });
    assert.equal(shortestPath(buildGraph([['a', 'b']]), 'a', 'z'), null);
  });
  it('dynamic programming', () => {
    assert.equal(coinChange([2], 3), -1);
    assert.equal(coinChange([1, 3, 4], 6), 2);
    assert.equal(editDistance('', 'abc'), 3);
    assert.equal(lcs('ABCBDAB', 'BDCABA').length, 4);
  });
  it('LRU cache', () => {
    const c = new LRUCache(2);
    c.set('a', 1).set('b', 2);
    c.get('a');
    c.set('c', 3);
    assert.deepEqual(c.keys(), ['a', 'c']);
  });
});
