// Modal — რედაქტირების ფანჯარა
function openEditModal(taskId) {
  const task = tasks.find((t) => String(t.id) === String(taskId));
  if (!task) return;

  editTaskId.value = task.id;
  editTitle.value = task.title;
  editDescription.value = task.description;
  editPriority.value = task.priority;
  editDueDate.value = task.dueDate || "";
  clearFormErrors("edit");

  editModal.hidden = false;
  document.body.style.overflow = "hidden";
  editTitle.focus();
}

function closeEditModal() {
  editModal.hidden = true;
  document.body.style.overflow = "";
  editForm.reset();
  clearFormErrors("edit");
}
