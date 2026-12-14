// Stack and queue
// A stack is last in, first out (push/pop). A queue is first in, first out.
// Array.shift() is O(n), so the queue keeps a head index instead.
//
// Run: node 16_data_structures_algorithms/01_stack_and_queue.js

export class Stack {
  #items = [];
  push(x) {
    this.#items.push(x);
    return this;
  }
  pop() {
    return this.#items.pop();
  }
  peek() {
    return this.#items.at(-1);
  }
  get size() {
    return this.#items.length;
  }
}

export class Queue {
  #items = [];
  #head = 0;
  enqueue(x) {
    this.#items.push(x);
    return this;
  }
  dequeue() {
    if (this.#head === this.#items.length) return undefined;
    const x = this.#items[this.#head++];
    if (this.#head > 1024 && this.#head * 2 > this.#items.length) {
      this.#items = this.#items.slice(this.#head); // compact now and then
      this.#head = 0;
    }
    return x;
  }
  get size() {
    return this.#items.length - this.#head;
  }
}

export function isBalanced(text) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = new Stack();
  for (const ch of text) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (ch in pairs && stack.pop() !== pairs[ch]) return false;
  }
  return stack.size === 0;
}

if (import.meta.main) {
  for (const s of ['{[()()]}', '([)]', '((']) console.log(s.padEnd(9), 'balanced:', isBalanced(s));
  const q = new Queue().enqueue('a').enqueue('b').enqueue('c');
  console.log('queue order:', q.dequeue(), q.dequeue(), 'left:', q.size);
}
