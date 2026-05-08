const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const count = document.getElementById("count");
const total = document.getElementById("total");
const removeBtn = document.getElementById("removeBtn");

let tasks = [];

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
      <div class="left ${task.completed ? "completed" : ""}">
        <input type="checkbox" ${task.completed ? "checked" : ""}>
        <span>${task.text}</span>
      </div>

      <div class="actions">
        <button onclick="editTask(${index})">edit</button>
        <button onclick="deleteTask(${index})">✖</button>
      </div>
    `;

        const checkbox = li.querySelector("input");

        checkbox.addEventListener("change", () => {
            tasks[index].completed = checkbox.checked;
            renderTasks();
        });

        taskList.appendChild(li);
    });

    updateCount();
}

function updateCount() {
    const completed = tasks.filter(task => task.completed).length;

    count.textContent = completed;
    total.textContent = tasks.length;
}

addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({
        text,
        completed: false
    });

    taskInput.value = "";
    renderTasks();
});

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function editTask(index) {
    const newText = prompt("Edit task:", tasks[index].text);

    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText;
        renderTasks();
    }
}

removeBtn.addEventListener("click", () => {
    tasks = tasks.filter(task => !task.completed);
    renderTasks();
});