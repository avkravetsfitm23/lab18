const todoContainer = document.getElementById('todo-list');
const totalCounter = document.getElementById('item-count');
const remainingCounter = document.getElementById('unchecked-count');

let currentId = 100;
let todosList = loadTodos();
renderAll();

function newTodo() {
    const task = prompt('Введіть нову справу:');
    if (!task) return;

    const todo = {
        id: currentId++,
        text: task,
        done: Math.random() < 0.5
    };

    todosList.push(todo);
    renderAll();
}

function generateTodoHTML(todo) {
    const checkedAttr = todo.done ? 'checked' : '';
    const labelClass = todo.done ? 'text-success text-decoration-line-through' : '';

    return `
        <li class="list-group-item">
            <input type="checkbox" class="form-check-input me-2" id="todo-${todo.id}" ${checkedAttr} onchange="toggleTodo(${todo.id})">
            <label for="todo-${todo.id}"><span class="${labelClass}">${todo.text}</span></label>
            <button class="btn btn-danger btn-sm float-end" onclick="removeTodo(${todo.id})">Видалити</button>
        </li>
    `;
}

function renderAll() {
    todoContainer.innerHTML = todosList.map(generateTodoHTML).join('');
    saveTodos();
    updateCounters();
}

function updateCounters() {
    totalCounter.textContent = todosList.length;
    remainingCounter.textContent = todosList.filter(todo => !todo.done).length;
}

function removeTodo(id) {
    todosList = todosList.filter(todo => todo.id !== id);
    renderAll();
}

function toggleTodo(id) {
    const todo = todosList.find(t => t.id === id);
    if (todo) todo.done = !todo.done;
    renderAll();
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todosList));
}

function loadTodos() {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
}
