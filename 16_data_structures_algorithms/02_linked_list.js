// Singly linked list
//
// Run: node 16_data_structures_algorithms/02_linked_list.js

export class LinkedList {
  head = null;
  size = 0;

  static from(iterable) {
    const list = new LinkedList();
    for (const x of iterable) list.append(x);
    return list;
  }

  append(value) {
    const node = { value, next: null };
    if (!this.head) this.head = node;
    else {
      let cur = this.head;
      while (cur.next) cur = cur.next;
      cur.next = node;
    }
    this.size++;
    return this;
  }

  prepend(value) {
    this.head = { value, next: this.head };
    this.size++;
    return this;
  }

  remove(value) {
    if (!this.head) return false;
    if (this.head.value === value) {
      this.head = this.head.next;
      this.size--;
      return true;
    }
    for (let cur = this.head; cur.next; cur = cur.next) {
      if (cur.next.value === value) {
        cur.next = cur.next.next;
        this.size--;
        return true;
      }
    }
    return false;
  }

  reverse() {
    let prev = null;
    let cur = this.head;
    while (cur) [cur.next, prev, cur] = [prev, cur, cur.next];
    this.head = prev;
    return this;
  }

  *[Symbol.iterator]() {
    for (let cur = this.head; cur; cur = cur.next) yield cur.value;
  }

  toString() {
    return [...this].join(' -> ') || '(empty)';
  }
}

if (import.meta.main) {
  const list = LinkedList.from([1, 2, 3, 4]).prepend(0);
  console.log('list:    ', String(list), ' size', list.size);
  list.remove(2);
  console.log('remove 2:', String(list));
  console.log('reversed:', String(list.reverse()));
}
