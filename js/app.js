// Application Initialization — აპლიკაციის გაშვება
function initializeApp() {
  loadTasksFromLocalStorage();
  setMinDueDate();
  updateCurrentDateTime();
  setInterval(updateCurrentDateTime, 1000);
  setupEventListeners();
  renderTasks();
}

document.addEventListener("DOMContentLoaded", initializeApp);
