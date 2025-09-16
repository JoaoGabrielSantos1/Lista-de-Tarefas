const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Carregar tarefas salvas no localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

// Adicionar tarefa
addTaskBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Digite uma tarefa!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <div>
      <button onclick="toggleComplete(this)">✔</button>
      <button class="delete" onclick="deleteTask(this)">✖</button>
    </div>
  `;

  taskList.appendChild(li);
  saveTasks();

  taskInput.value = "";
}

// Marcar como concluída
function toggleComplete(btn) {
  const li = btn.parentElement.parentElement;
  li.classList.toggle("completed");
  saveTasks();
}

// Excluir tarefa
function deleteTask(btn) {
  const li = btn.parentElement.parentElement;
  li.remove();
  saveTasks();
}

// Salvar no localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Carregar do localStorage
function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(task => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");
    li.innerHTML = `
      <span>${task.text}</span>
      <div>
        <button onclick="toggleComplete(this)">✔</button>
        <button class="delete" onclick="deleteTask(this)">✖</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}