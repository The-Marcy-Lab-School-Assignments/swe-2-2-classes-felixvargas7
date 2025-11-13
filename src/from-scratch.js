class Rectangle {
  constructor(length, width) {
    this.length = length
    this.width = width
  }
  getArea() {
    return this.length * this.width
  }
  getPerimeter() {
    return 2 * (this.length + this.width)
  }
  isSquare() {
    return this.length === this.width
  }

};

class Vehicle {
  constructor(type, capacity, color = "black") {
    this.type = type
    this.capacity = capacity
    this.color = color
    this.passengers = []
  }
  paint(color) {
    this.color = color
    return this.color
  }
  addPassenger(passenger) {
    if (this.passengers.length >= this.capacity) {
      return -1;
    }
    this.passengers.push(passenger);
    return this.passengers.length;
  }

}

class PasswordManager {
  #password;

  constructor(password) {
    this.#password = password;
  }

  checkPassword(attempt) {
    return attempt === this.#password;
  }

  setPassword(oldPassword, newPassword) {
    if (oldPassword === this.#password) {
      this.#password = newPassword;
      return true;
    }
    return false;
  }
}

class TodoList {
  #items;

  constructor(title) {
    this.title = title
    this.#items = [];
  }

  addItem(description) {
    this.#items.push(description)
    return this.#items.length;
  }

  removeItem(description) {
    const index = this.#items.indexOf(description);
    if (index === -1) {
      return null;
    }
    const removed = this.#items.splice(index, 1)[0];
    return removed;
  }
  getItems() {
    return [...this.#items];
  }
}

class BankAccount {
  static #totalHolding = 0;
  #balance;

  constructor(firstName, lastName, balance = 0) {
    this.firstName = firstName
    this.lastName = lastName
    this.#balance = balance
    BankAccount.#totalHolding += balance
  }

  deposit(amount) {
    this.#balance += amount;
    return `Your balance is $${this.#balance.toFixed(2)}.`
  }

  withdraw(amount) {
    if (amount > this.#balance.toFixed(2)) {
      return `You do not have enough funds.`
    }
    this.#balance -= amount;
    return `Your balance is $${this.#balance.toFixed(2)}.`
  }

  showBalance(amount) {
    return `Your balance is $${this.#balance.toFixed(2)}`
  }



}

module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};
