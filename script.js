const form = document.getElementById("task-form");
const input = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const alertMsg = document.getElementById("alert-msg");
const emptyMessage = document.getElementById("empty-message");
const template = document.getElementById("task-template");
const fragment = document.createDocumentFragment();

const STORAGE_KEY = "proyecto13_tasks_brandon_5f";
let tasks = {};

function loadTasks() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        tasks = JSON.parse(saved);
    }
    renderTasks();
}

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function showAlert(message) {
    alertMsg.textContent = message;
}

function setTasks(event) {
    event.preventDefault();

    const cleanText = input.value.trim();
    if (cleanText === "") {
        showAlert("El campo no puede estar vacío ni contener solo espacios.");
        return;
    }

    showAlert("");

    const taskId = String(Date.now());
    tasks[taskId] = {
        id: taskId,
        text: cleanText,
        completed: false
    };

    saveTasks();
    renderTasks();
    form.reset();
    input.focus();
}

function renderTasks() {
    listContainer.innerHTML = "";

    const ids = Object.keys(tasks);
    if (ids.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    ids.forEach((id) => {
        const task = tasks[id];
        const clone = template.content.cloneNode(true);
        const li = clone.querySelector("li");
        const taskText = clone.querySelector(".task-text");
        const toggleBtn = clone.querySelector(".btn-toggle");
        const deleteBtn = clone.querySelector(".btn-delete");

        taskText.textContent = task.text;
        taskText.dataset.id = task.id;
        toggleBtn.dataset.id = task.id;
        deleteBtn.dataset.id = task.id;

        if (task.completed) {
            li.classList.add("checked");
            toggleBtn.textContent = "Deshacer";
        } else {
            toggleBtn.textContent = "Completar";
        }

        fragment.appendChild(clone);
    });

    listContainer.appendChild(fragment);
}

function handleListClick(event) {
    const target = event.target;
    const id = target.dataset.id;

    if (!id || !tasks[id]) {
        return;
    }

    if (target.classList.contains("btn-toggle") || target.classList.contains("task-text")) {
        tasks[id].completed = !tasks[id].completed;
        saveTasks();
        renderTasks();
    } else if (target.classList.contains("btn-delete")) {
        delete tasks[id];
        saveTasks();
        renderTasks();
    }
}

form.addEventListener("submit", setTasks);
listContainer.addEventListener("click", handleListClick);
document.addEventListener("DOMContentLoaded", loadTasks);