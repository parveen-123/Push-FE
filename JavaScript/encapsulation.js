class Bank {
    #balance;
    constructor(balance) {
        this.#balance = balance;
    }

    deposit(amount) {
        this.#balance += amount;
    }

    withdraw(amount) {
        this.#balance -= amount;
    }

    checkbalance(balance) {
        return this.#balance;
    }
}

let a = new Bank(20000);
a.deposit(10000);
a.withdraw(200);
console.log(a.checkbalance());