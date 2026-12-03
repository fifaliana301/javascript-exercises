// Exemple complet : Compte bancaire

let bankAccount = {
  owner: "John",
  balance: 1000,
  transactions: [],

  deposit(amount) {
    if (amount > 0) {
      this.balance += amount;
      this.transactions.push({ type: "deposit", amount });
    }
    return this;
  },

  withdraw(amount) {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      this.transactions.push({ type: "withdrawal", amount });
    }
    return this;
  },

  getBalance() {
    return this.balance;
  }
};

bankAccount.deposit(500).withdraw(200);
bankAccount.getBalance(); // 1300

