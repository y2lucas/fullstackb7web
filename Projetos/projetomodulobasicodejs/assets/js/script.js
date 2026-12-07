const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const emptyMessage = document.querySelector("#empty-message");

const tasks = [];

function renderTasks() {
  taskList.replaceChildren();
  emptyMessage.hidden = tasks.length > 0;

  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    item.className = "task-item";

    const checkbox = document.createElement("input");
    checkbox.className = "task-checkbox";
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.dataset.index = index;
    checkbox.setAttribute("aria-label", `Concluir tarefa: ${task.text}`);

    const text = document.createElement("span");
    text.className = task.completed ? "task-text completed" : "task-text";
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "button button-delete";
    deleteButton.type = "button";
    deleteButton.dataset.index = index;
    deleteButton.textContent = "Excluir";
    deleteButton.setAttribute("aria-label", `Excluir tarefa: ${task.text}`);

    item.append(checkbox, text, deleteButton);
    taskList.append(item);
  });
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    return;
  }

  tasks.push({ text, completed: false });
  taskInput.value = "";
  renderTasks();
  taskInput.focus();
});

taskList.addEventListener("change", (event) => {
  if (!event.target.matches(".task-checkbox")) {
    return;
  }

  const index = Number(event.target.dataset.index);
  tasks[index].completed = event.target.checked;
  renderTasks();
});

taskList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".button-delete");
  if (!deleteButton) {
    return;
  }

  const index = Number(deleteButton.dataset.index);
  tasks.splice(index, 1);
  renderTasks();
});
