// const addBtn = document.getElementById("addBtn");
// const taskInput = document.getElementById("taskInput");
// const taskList = document.getElementById("taskList");

// addBtn.addEventListener("click", addTask);

// function addTask() {
//   const taskText = taskInput.value.trim();
//   if (taskText === "") return;

//   const li = document.createElement("li");

//   const span = document.createElement("span");
//   span.textContent = taskText;

//   // Toggle complete
//   span.addEventListener("click", () => {
//     span.classList.toggle("completed");
//   });

//   // Delete button
//   const deleteBtn = document.createElement("button");
//   deleteBtn.textContent = "🗑️";
//   deleteBtn.addEventListener("click", () => {
//     li.remove();
//   });

//   li.appendChild(span);
//   li.appendChild(deleteBtn);
//   taskList.appendChild(li);

//   taskInput.value = "";
// }

const addBtn = document.getElementById("addBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const taskInput = document.getElementById("taskInput");
const taskTime = document.getElementById("taskTime");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Load tasks
window.onload = () => {
  tasks.forEach(task => renderTask(task));
};

addBtn.addEventListener("click", addTask);
clearAllBtn.addEventListener("click", clearAll);

function addTask() {
  const text = taskInput.value.trim();
  const time = taskTime.value;

  if (text === "") return;

  const taskObj = {
    text,
    time,
    completed: false
  };

  tasks.push(taskObj);
  saveTasks();
  renderTask(taskObj);

  taskInput.value = "";
  taskTime.value = "";
}

function renderTask(task) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = task.text;

  if (task.completed) span.classList.add("completed");

  // Date/time display
  const timeEl = document.createElement("small");
  timeEl.textContent = task.time ? `⏰ ${task.time}` : "";

  // Toggle complete
  span.addEventListener("click", () => {
    task.completed = !task.completed;
    span.classList.toggle("completed");
    saveTasks();
  });

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => {
    const newText = prompt("Edit task:", task.text);
    if (newText) {
      task.text = newText;
      span.textContent = newText;
      saveTasks();
    }
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.addEventListener("click", () => {
    tasks = tasks.filter(t => t !== task);
    li.remove();
    saveTasks();
  });

  li.appendChild(span);
  li.appendChild(timeEl);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
}

//  Clear all tasks
function clearAll() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    saveTasks();
    taskList.innerHTML = "";
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}