function addTask() {
  const taskInput = document.getElementById("taskInput");
  const dateTimeInput = document.getElementById("taskDateTime");

  const taskText = taskInput.value.trim();
  const taskTime = dateTimeInput.value;

  if (taskText === "") return alert("Please enter a task.");

  const taskList = document.getElementById("taskList");

  const li = document.createElement("li");

  const taskInfo = document.createElement("span");
  taskInfo.className = "task-info";
  taskInfo.innerHTML = `<strong>${taskText}</strong><br><small>${taskTime}</small>`;

  // Buttons
  const completeBtn = document.createElement("button");
  completeBtn.innerText = "✔";
  completeBtn.className = "complete-btn";
  completeBtn.onclick = () => {
    li.classList.toggle("completed");
  };

  const editBtn = document.createElement("button");
  editBtn.innerText = "✏️";
  editBtn.className = "edit-btn";
  editBtn.onclick = () => editTask(taskInfo);

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "🗑️";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = () => {
    li.remove();
  };

  li.appendChild(taskInfo);
  li.appendChild(completeBtn);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = "";
  dateTimeInput.value = "";
}

function editTask(taskInfo) {
  const currentText = taskInfo.querySelector("strong").innerText;
  const currentDate = taskInfo.querySelector("small").innerText;

  const newText = prompt("Edit Task:", currentText);
  const newDate = prompt("Edit Date & Time:", currentDate);

  if (newText !== null && newText.trim() !== "") {
    taskInfo.innerHTML = `<strong>${newText}</strong><br><small>${newDate}</small>`;
  }
}
