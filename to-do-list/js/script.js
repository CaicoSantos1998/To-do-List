window.onload = loadTasks;

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => addTaskToList(task));
}

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") return;

    addTaskToList(task);

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
}

function addTaskToList(task) {
    let li = document.createElement("li");
    li.innerHTML = `${task}<button onclick="removeTask(this)">X</button>`;

    document.getElementById("taskList").appendChild(li);
}

function removeTask(button) {
    let li = button.parentElement;
    let task = li.firstChild.textContent.trim();

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t !== task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    li.remove();
}
