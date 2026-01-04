const todo = document.querySelector('.todo');
const listval = document.querySelector('.task');

const getTodoListFromLS = () => {
    const data = JSON.parse(localStorage.getItem("tododata"));
    return Array.isArray(data) ? data : [];
};

const addTodoListToLocalStorage = (todoList) => {
    localStorage.setItem("tododata", JSON.stringify(todoList));
};

const renderTodo = (task) => {
    const li = document.createElement('li');
    li.style.display = "flex";
    li.style.gap = "10px";
    li.style.alignItems = "center";

    const span = document.createElement('span');
    span.innerText = task;

    const editBtn = document.createElement('button');
    editBtn.innerText = "Edit";

    const delBtn = document.createElement('button');
    delBtn.innerText = "Delete";

    // 🔴 DELETE
    delBtn.addEventListener('click', () => {
        let todos = getTodoListFromLS();
        todos = todos.filter(t => t !== span.innerText);
        addTodoListToLocalStorage(todos);
        li.remove();
    });

    // ✏️ EDIT
    editBtn.addEventListener('click', () => {
        const newTask = prompt("Edit task:", span.innerText);
        if (newTask === null || newTask.trim() === "") return;

        let todos = getTodoListFromLS();
        const index = todos.indexOf(span.innerText);
        if (index !== -1) {
            todos[index] = newTask.trim();
            addTodoListToLocalStorage(todos);
            span.innerText = newTask.trim();
        }
    });

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(delBtn);
    todo.appendChild(li);
};

const addtodo = (e) => {
    e.preventDefault();

    const newTodo = listval.value.trim();
    if (newTodo === "") {
        alert("Please enter a task");
        return;
    }

    let todos = getTodoListFromLS();
    if (todos.includes(newTodo)) {
        alert("Task already exists");
        return;
    }

    todos.push(newTodo);
    addTodoListToLocalStorage(todos);
    renderTodo(newTodo);

    listval.value = "";
};

// Load stored todos
const showTodoList = () => {
    getTodoListFromLS().forEach(renderTodo);
};

 showTodoList();
document.querySelector('.submit').addEventListener('click', addtodo);
