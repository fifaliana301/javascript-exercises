class User {
  #name;
  #email;

  constructor(name, email) { this.name = name; this.email = email; }

  get name() { return this.#name; }
  set name(v) {
    if (!v || v.trim().length < 2) throw new Error("Name too short");
    this.#name = v.trim();
  }

  get email() { return this.#email; }
  set email(v) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) throw new Error("Invalid email");
    this.#email = v.toLowerCase();
  }
}

let user = new User("John", "JOHN@EXAMPLE.COM");
console.log(user.email);  // "john@example.com"