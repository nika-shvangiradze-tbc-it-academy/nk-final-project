// Task Actions — დავალებების CRUD ოპერაციები
function createTask(title, description, priority, dueDate) {
  return {
    id: Date.now(),
    title: title.trim(),
    description: description.trim(),
    priority,
    completed: false,
    createdAt: new Date().toISOString(),
    dueDate: dueDate || "",
    source: "local"
  };
}

function addTask(event) {
  event.preventDefault();

  const title = taskTitleInput.value;
  const description = taskDescriptionInput.value;
  const priority = taskPriorityInput.value;
  const dueDate = taskDueDateInput.value;

  if (!validateTaskForm(title, description, dueDate, "add")) {
    return;
  }

  const task = createTask(title, description, priority, dueDate);
  tasks.push(task);
  saveTasksToLocalStorage();
  renderTasks();
  taskForm.reset();
  showNotification("დავალება წარმატებით დაემატა");
}

function toggleTaskStatus(taskId) {
  const task = tasks.find((t) => String(t.id) === String(taskId));
  if (task) {
    task.completed = !task.completed;
    saveTasksToLocalStorage();
    renderTasks();
    showNotification(
      task.completed ? "დავალება შესრულებულად მონიშნულია" : "დავალება შეუსრულებლად მონიშნულია"
    );
  }
}

function deleteTask(taskId) {
  const task = tasks.find((t) => String(t.id) === String(taskId));
  if (!task) return;

  const confirmed = confirm(`ნამდვილად გსურთ დავალების "${task.title}" წაშლა?`);
  if (!confirmed) return;

  tasks = tasks.filter((t) => String(t.id) !== String(taskId));
  saveTasksToLocalStorage();
  renderTasks();
  showNotification("დავალება წარმატებით წაიშალა");
}

function updateTask(event) {
  event.preventDefault();

  const taskId = editTaskId.value;
  const title = editTitle.value;
  const description = editDescription.value;
  const priority = editPriority.value;
  const dueDate = editDueDate.value;

  if (!validateTaskForm(title, description, dueDate, "edit")) {
    return;
  }

  const task = tasks.find((t) => String(t.id) === String(taskId));
  if (!task) return;

  task.title = title.trim();
  task.description = description.trim();
  task.priority = priority;
  task.dueDate = dueDate || "";

  saveTasksToLocalStorage();
  renderTasks();
  closeEditModal();
  showNotification("დავალება წარმატებით განახლდა");
}

function markAllCompleted() {
  if (tasks.length === 0) {
    showNotification("დავალებები არ არის", "info");
    return;
  }

  tasks = tasks.map((task) => ({ ...task, completed: true }));
  saveTasksToLocalStorage();
  renderTasks();
  showNotification("ყველა დავალება შესრულებულად მონიშნულია");
}

function clearCompletedTasks() {
  const completedCount = tasks.filter((t) => t.completed).length;
  if (completedCount === 0) {
    showNotification("შესრულებული დავალებები არ არის", "info");
    return;
  }

  const confirmed = confirm(`ნამდვილად გსურთ ${completedCount} შესრულებული დავალების წაშლა?`);
  if (!confirmed) return;

  tasks = tasks.filter((t) => !t.completed);
  saveTasksToLocalStorage();
  renderTasks();
  showNotification("შესრულებული დავალებები წაიშალა");
}

function clearAllTasks() {
  if (tasks.length === 0) {
    showNotification("დავალებები არ არის", "info");
    return;
  }

  const confirmed = confirm("ნამდვილად გსურთ ყველა დავალების წაშლა? ეს მოქმედება შეუქცევადია.");
  if (!confirmed) return;

  tasks = [];
  saveTasksToLocalStorage();
  renderTasks();
  showNotification("ყველა დავალება წაიშალა");
}
