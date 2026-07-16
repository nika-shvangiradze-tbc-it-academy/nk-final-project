// Rendering — დავალებების ვიზუალური გამოტანა
function createTaskCard(task) {
  const overdue = isTaskOverdue(task);

  const card = document.createElement("article");
  card.classList.add("task-card", `priority-${task.priority}`);
  card.dataset.id = task.id;
  card.setAttribute("role", "listitem");

  if (task.completed) {
    card.classList.add("completed");
  }
  if (overdue) {
    card.classList.add("overdue");
  }

  const header = document.createElement("div");
  header.classList.add("task-header");

  const title = document.createElement("h3");
  title.classList.add("task-title");
  title.textContent = task.title;

  const badges = document.createElement("div");
  badges.classList.add("task-badges");

  const priorityBadge = document.createElement("span");
  priorityBadge.classList.add("badge", `badge-priority-${task.priority}`);
  priorityBadge.textContent = PRIORITY_LABELS[task.priority] || task.priority;

  const statusBadge = document.createElement("span");
  statusBadge.classList.add("badge", task.completed ? "badge-completed" : "badge-pending");
  statusBadge.textContent = task.completed ? "შესრულებული" : "შეუსრულებელი";

  badges.appendChild(priorityBadge);
  badges.appendChild(statusBadge);

  if (task.source === "api") {
    const apiBadge = document.createElement("span");
    apiBadge.classList.add("badge", "badge-source-api");
    apiBadge.textContent = "API";
    badges.appendChild(apiBadge);
  }

  if (overdue) {
    const overdueBadge = document.createElement("span");
    overdueBadge.classList.add("badge", "badge-overdue");
    overdueBadge.textContent = "ვადაგადაცილებულია";
    badges.appendChild(overdueBadge);
  }

  header.appendChild(title);
  header.appendChild(badges);
  card.appendChild(header);

  if (task.description) {
    const description = document.createElement("p");
    description.classList.add("task-description");
    description.textContent = task.description;
    card.appendChild(description);
  } else {
    const noDesc = document.createElement("p");
    noDesc.classList.add("task-description");
    noDesc.textContent = "აღწერა არ არის";
    card.appendChild(noDesc);
  }

  const meta = document.createElement("div");
  meta.classList.add("task-meta");

  const createdMeta = document.createElement("span");
  createdMeta.textContent = `შექმნა: ${formatDate(task.createdAt)}`;

  const dueMeta = document.createElement("span");
  dueMeta.textContent = `ვადა: ${task.dueDate ? formatDate(task.dueDate) : "—"}`;

  const sourceMeta = document.createElement("span");
  sourceMeta.textContent = `წყარო: ${task.source === "api" ? "API" : "local"}`;

  meta.appendChild(createdMeta);
  meta.appendChild(dueMeta);
  meta.appendChild(sourceMeta);
  card.appendChild(meta);

  const actions = document.createElement("div");
  actions.classList.add("task-actions");

  const toggleLabel = document.createElement("label");
  toggleLabel.classList.add("task-toggle");

  const toggleCheckbox = document.createElement("input");
  toggleCheckbox.type = "checkbox";
  toggleCheckbox.checked = task.completed;
  toggleCheckbox.dataset.action = "toggle";
  toggleCheckbox.dataset.id = task.id;
  toggleCheckbox.setAttribute("aria-label", `დავალების "${task.title}" სტატუსის შეცვლა`);

  const toggleText = document.createElement("span");
  toggleText.textContent = task.completed ? "შესრულებული" : "შეუსრულებელი";

  toggleLabel.appendChild(toggleCheckbox);
  toggleLabel.appendChild(toggleText);

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.classList.add("btn", "btn-secondary", "btn-sm");
  editBtn.dataset.action = "edit";
  editBtn.dataset.id = task.id;
  editBtn.textContent = "რედაქტირება";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.classList.add("btn", "btn-danger", "btn-sm");
  deleteBtn.dataset.action = "delete";
  deleteBtn.dataset.id = task.id;
  deleteBtn.textContent = "წაშლა";

  actions.appendChild(toggleLabel);
  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);
  card.appendChild(actions);

  return card;
}

function renderTasks() {
  tasksList.innerHTML = "";

  const filtered = getFilteredTasks();
  const sorted = getSortedTasks(filtered);

  if (tasks.length === 0) {
    const empty = document.createElement("div");
    empty.classList.add("empty-state");
    empty.textContent = "დავალებები ჯერ არ არის დამატებული.";
    tasksList.appendChild(empty);
  } else if (sorted.length === 0) {
    const empty = document.createElement("div");
    empty.classList.add("empty-state");
    empty.textContent = "შესაბამისი დავალება ვერ მოიძებნა.";
    tasksList.appendChild(empty);
  } else {
    for (const task of sorted) {
      tasksList.appendChild(createTaskCard(task));
    }
  }

  updateStatistics();
}

function updateStatistics() {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.filter((t) => !t.completed).length;
  const overdue = tasks.filter((t) => isTaskOverdue(t)).length;

  statTotal.textContent = total;
  statCompleted.textContent = completed;
  statPending.textContent = pending;
  statOverdue.textContent = overdue;
}
