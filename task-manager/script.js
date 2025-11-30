let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const categoryInput = document.getElementById("category-input");
const taskList = document.getElementById("task-list");
const categoryFilter = document.getElementById("category-filter");

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
  taskList.innerHTML = "";
  let filteredTasks = tasks.filter(task =>
    filter === "all" || task.category === filter
  );

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = `${task.name} [${task.category}]`;
    if (task.completed) {
      taskText.style.textDecoration = "line-through";
    }

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = task.completed ? "Undo" : "Done";
    toggleBtn.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks(categoryFilter.value);
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks(categoryFilter.value);
      updateCategoryFilter();
    };

    li.append(taskText, toggleBtn, deleteBtn);
    taskList.appendChild(li);
  });
}

function updateCategoryFilter() {
  const categories = [...new Set(tasks.map(t => t.category))];
  categoryFilter.innerHTML = `<option value="all">All Categories</option>`;
  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

taskForm.onsubmit = (e) => {
  e.preventDefault();
  const name = taskInput.value.trim();
  const category = categoryInput.value.trim() || "General";
  if (!name) return;

  tasks.push({ name, category, completed: false });
  saveTasks();
  renderTasks(categoryFilter.value);
  updateCategoryFilter();

  taskInput.value = "";
  categoryInput.value = "";
};

categoryFilter.onchange = () => {
  renderTasks(categoryFilter.value);
};

renderTasks();
updateCategoryFilter();
