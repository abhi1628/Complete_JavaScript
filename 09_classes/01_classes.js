// Classes, private fields and static members
//
// Run: node 09_classes/01_classes.js

export class BankAccount {
  static #nextId = 1;
  #balance = 0; // private: only code inside the class can read it

  constructor(owner, opening = 0) {
    this.id = BankAccount.#nextId++;
    this.owner = owner;
    if (opening > 0) this.deposit(opening);
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {
    if (amount <= 0) throw new RangeError('deposit must be positive');
    this.#balance += amount;
    return this;
  }

  withdraw(amount) {
    if (amount > this.#balance) throw new Error(`insufficient funds: balance ${this.#balance}`);
    this.#balance -= amount;
    return this;
  }

  static transfer(from, to, amount) {
    from.withdraw(amount);
    to.deposit(amount);
  }

  toString() {
    return `#${this.id} ${this.owner}: ${this.#balance}`;
  }
}

if (import.meta.main) {
  const a = new BankAccount('Asha', 500);
  const b = new BankAccount('Ravi');
  a.deposit(250).withdraw(100); // methods return this, so they chain
  BankAccount.transfer(a, b, 300);
  console.log(String(a), '|', String(b));
  try {
    b.withdraw(1000);
  } catch (err) {
    console.log('error:', err.message);
  }
  console.log('private field is hidden:', Object.keys(a));
}
