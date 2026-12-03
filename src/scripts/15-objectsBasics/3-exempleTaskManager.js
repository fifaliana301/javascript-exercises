let taskManager = {
  tasks: [],
  nextId: 1,

  addTask(title, priority = "medium") {
    this.tasks.push({ id: this.nextId++, text: title, priority, done: false });
    return this;
  },

  complete(id) {
    let task = this.tasks.find((t) => t.id === id);
    if (task) task.done = true;
    return this;
  },

  getStats() {
    return {
      total: this.tasks.length,
      completed: this.tasks.filter((t) => t.done).length
    };
  }
};

taskManager.addTask("Learn JS", "high").addTask("Build project").complete(1);
taskManager.getStats(); // { total: 2, completed: 1 }