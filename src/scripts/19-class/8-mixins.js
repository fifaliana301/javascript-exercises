// Un mixin est un objet qui fournit des méthodes que vous pouvez ajouter à d'autres objets.

let Serializable = {
  serialize() { return JSON.stringify(this); }
};

class User { constructor(name) { this.name = name; } }

Object.assign(User.prototype, Serializable);
let user = new User("John");
console.log(user.serialize()); // '{"name":"John"}'

// Combinez plusieurs comportements avec Object.assign.

let Timestamped = {
  setTimestamps() { this.createdAt = new Date(); }
};

let SoftDeletable = {
  softDelete() { this.deletedAt = new Date(); },
  get isDeleted() { return this.deletedAt !== null; }
};

class Post {
  constructor(title) { this.title = title; this.setTimestamps(); }
}

Object.assign(Post.prototype, Timestamped, SoftDeletable);

let post = new Post("Hello");
post.softDelete();
console.log(post.isDeleted); // true



