const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// Add Task Function
function addTask() {
    if (inputBox.value === "") {
        alert("Please write something!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; // delete icon
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}

// Check or Delete Task
listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

// Save tasks to localStorage
function saveData() {
    localStorage.setItem("todoData", listContainer.innerHTML);
}

// Load saved tasks
function showTask() {
    listContainer.innerHTML = localStorage.getItem("todoData");
}

showTask();