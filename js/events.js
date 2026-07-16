// Event Listeners — მოვლენების დამუშავება
function handleTaskListClick(event) {
  const target = event.target;

  if (target.type === "checkbox") return;

  const action = target.dataset.action;
  const taskId = target.dataset.id;

  if (!action || !taskId) return;

  switch (action) {
    case "edit":
      openEditModal(taskId);
      break;
    case "delete":
      deleteTask(taskId);
      break;
  }
}

function handleTaskListChange(event) {
  if (event.target.dataset.action === "toggle") {
    toggleTaskStatus(event.target.dataset.id);
  }
}

function handleModalOverlayClick(event) {
  if (event.target === editModal) {
    closeEditModal();
  }
}

function handleKeydown(event) {
  if (event.key === "Escape" && !editModal.hidden) {
    closeEditModal();
  }
}

function setupEventListeners() {
  taskForm.addEventListener("submit", addTask);
  editForm.addEventListener("submit", updateTask);

  searchInput.addEventListener("input", renderTasks);
  statusFilter.addEventListener("change", renderTasks);
  priorityFilter.addEventListener("change", renderTasks);
  sortSelect.addEventListener("change", renderTasks);

  tasksList.addEventListener("click", handleTaskListClick);
  tasksList.addEventListener("change", handleTaskListChange);

  fetchApiBtn.addEventListener("click", fetchApiTasks);
  markAllBtn.addEventListener("click", markAllCompleted);
  clearCompletedBtn.addEventListener("click", clearCompletedTasks);
  clearAllBtn.addEventListener("click", clearAllTasks);

  closeModalBtn.addEventListener("click", closeEditModal);
  cancelEditBtn.addEventListener("click", closeEditModal);
  editModal.addEventListener("click", handleModalOverlayClick);
  document.addEventListener("keydown", handleKeydown);
}
