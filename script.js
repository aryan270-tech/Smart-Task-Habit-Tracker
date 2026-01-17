const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const error = document.getElementById("error");
const counter = document.getElementById("counter");
const filterButtons = document.querySelectorAll(".filters button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Render Tasks
function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "pending") return !task.completed;
    return true;
  });

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.innerText = task.text;
    if (task.completed) span.classList.add("completed");

    span.addEventListener("click", () => toggleTask(index));

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("edit-btn");
    editBtn.addEventListener("click", () => editTask(index));

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => deleteTask(index));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);
    taskList.appendChild(li);
  });

  updateCounter();
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add Task
taskForm.addEventListener("submit", function (e) {
  e.preventDefault();

  if (taskInput.value.trim() === "") {
    error.innerText = "Task cannot be empty!";
    return;
  }

  error.innerText = "";
  tasks.push({ text: taskInput.value, completed: false });
  taskInput.value = "";
  renderTasks();
});

// Toggle Completion
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Delete Task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Edit Task
function editTask(index) {
  const newText = prompt("Edit your task:", tasks[index].text);

  if (newText === null) return;

  if (newText.trim() === "") {
    alert("Task cannot be empty!");
    return;
  }

  tasks[index].text = newText;
  renderTasks();
}

// Task Counter
function updateCounter() {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;

  counter.innerText = `Total: ${total} | Completed: ${completed} | Pending: ${pending}`;
}

// Filters
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filters .active").classList.remove("active");
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

// Initial Render
renderTasks();
