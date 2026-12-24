let tasks = [];

// Function to add a task
function addTask() {
  let input = document.getElementById("taskInput");

  let taskName = input.value.trim();

  // Prevent empty tasks
  if (taskName === "") {
    alert("Please enter a task!");
    return;
  }

  // Create a task object
  let task = {
    name: taskName,
    completed: false,
  };

  tasks.push(task);

  input.value = "";

  displayTasks();
}

// Function to display tasks
function displayTasks() {
  let taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    let li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    // Checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.onchange = function () {
      toggleTask(index);
    };

    // Task name
    let span = document.createElement("span");
    span.innerText = task.name;

    // Delete button
    let deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.onclick = function () {
      deleteTask(index);
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);
  });

  updateStats();
}

// Function to mark task completed or incomplete
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;

  displayTasks();
}

// Function to delete a task
function deleteTask(index) {
  tasks.splice(index, 1);

  displayTasks();
}

// Function to update task counts
function updateStats() {
  let total = tasks.length;

  let completed = tasks.filter(function (task) {
    return task.completed;
  }).length;

  document.getElementById("totalTasks").innerText = total;

  document.getElementById("completedTasks").innerText = completed;
}
