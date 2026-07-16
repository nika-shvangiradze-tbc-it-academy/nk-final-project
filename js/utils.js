// Utils — საერთო დამხმარე ფუნქციები
function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function setMinDueDate() {
  const today = getTodayDateString();
  taskDueDateInput.min = today;
  editDueDate.min = today;
}

function formatDate(dateString) {
  if (!dateString) return "—";
  const date = new Date(dateString);
  if (dateString.includes("T")) {
    return date.toLocaleDateString("ka-GE", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }
  return date.toLocaleDateString("ka-GE", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function isTaskOverdue(task) {
  if (!task.dueDate || task.completed) return false;

  const today = new Date(getTodayDateString());
  const due = new Date(task.dueDate);
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);

  return due < today;
}

function showNotification(message, type = "success") {
  if (notificationTimeout) {
    clearTimeout(notificationTimeout);
  }

  notification.textContent = message;
  notification.className = "notification show";
  if (type === "error") {
    notification.classList.add("error");
  } else if (type === "info") {
    notification.classList.add("info");
  }
  notification.hidden = false;

  notificationTimeout = setTimeout(() => {
    notification.classList.remove("show");
    notificationTimeout = setTimeout(() => {
      notification.hidden = true;
    }, 300);
  }, 3000);
}

function updateCurrentDateTime() {
  const now = new Date();
  const dateStr = now.toLocaleDateString("ka-GE", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const timeStr = now.toLocaleTimeString("ka-GE", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  currentDateTime.textContent = `${dateStr} | ${timeStr}`;
}
