
let todos = [];

function addTodo(text) {
  todos.push({ text, done: false });
}

function completeTodo(index) {
  if (index >= 0 && index < todos.length) {
    todos[index].done = true;
  }
}

function listTodos() {
  todos.forEach((todo, i) => {
    let status = todo.done ? "✓" : "○";
    console.log(`${i + 1}. ${status} ${todo.text}`);
  });
}

addTodo("Learn JavaScript");
addTodo("Build a project");
listTodos();
completeTodo(0);
listTodos();