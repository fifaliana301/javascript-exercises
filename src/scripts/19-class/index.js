
class Counter {
    count = 0;
    increment() {
        this.count += 1;
        return this;
    }
}

const a = new Counter();
const b = new Counter();
a.increment().increment();

console.log(a.count); // 2
console.log(b.count); // 0 — separate state

// new Le constructeur est exécuté, thisun nouvel objet est créé et renvoyé. Chaque instance possède ses propres champs ; les méthodes sont partagées.

class Todo {
    done = false;
    constructor(title) { 
        this.title = title; 
    }

    complete() { 
        this.done = true; 
        return this; 
    }
}

const task = new Todo("Ship the lesson").complete();
console.log(task); // Todo { done: true, title: "Ship the lesson" }