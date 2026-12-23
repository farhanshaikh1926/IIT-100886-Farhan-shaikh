const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const total = document.getElementById("total");
const completed = document.getElementById("completed");

function updateCount() {
    total.textContent = taskList.children.length;
    completed.textContent =
        taskList.querySelectorAll(".done").length;
}

addTask.addEventListener("click", function () {
    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    const text = document.createElement("span");
    const deleteBtn = document.createElement("button");

    checkbox.type = "checkbox";
    text.textContent = task;
    deleteBtn.textContent = "Delete";

    checkbox.addEventListener("change", function () {
        li.classList.toggle("done", checkbox.checked);
        updateCount();
    });

    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateCount();
    });

    li.append(checkbox, text, deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
    updateCount();
});