
class Account {
  static currency = "USD";
  #balance = 0;

  constructor(owner, opening = 0) {
    this.owner = owner;
    this.#balance = opening;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("amount must be positive");
    this.#balance += amount;
    return this;
  }

  get balance() { return this.#balance; }
}

const acc = new Account("Ada", 50).deposit(25);
console.log(acc.balance);     // 75
console.log(Account.currency); // "USD"
// acc.#balance;               // SyntaxError — private

// L' get balance() accesseur permet une lecture sans exposer le champ.
// Des gardes à l'intérieur depositveillent au maintien de l'équilibre à la frontière.
// Le retour this permet d'enchaîner les opérations sans état supplémentaire.