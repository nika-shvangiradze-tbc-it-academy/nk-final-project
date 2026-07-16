// Local Storage — მონაცემების შენახვა და ჩატვირთვა
function saveTasksToLocalStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("მონაცემების შენახვა ვერ მოხერხდა:", error);
    showNotification("მონაცემების შენახვა ვერ მოხერხდა", "error");
  }
}

function loadTasksFromLocalStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      tasks = Array.isArray(parsed) ? parsed : [];
    } else {
      tasks = [];
    }
  } catch (error) {
    console.error("მონაცემების წაკითხვა ვერ მოხერხდა:", error);
    tasks = [];
    showNotification("შენახული მონაცემების წაკითხვა ვერ მოხერხდა", "error");
  }
}
