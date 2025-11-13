class bankAccount {
    constructor(name, balance) {
        this.name = name;
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;
        console.log(`${this.name} deposited ${this.balance} And the new balance is ${this.balance}`)
    }

    withdraw(amount) {
        this.balance -= amount;
        console.log(`${this.name} withdrawn ${amount} and the new balance is ${this.balance}`)
    }
}

const account = new bankAccount("rokib", 1000);
account.deposit(500);
account.withdraw(200);








