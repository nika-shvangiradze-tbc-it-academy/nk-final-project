// Filters and Sorting — ძიება, ფილტრაცია და სორტირება
function getFilteredTasks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;
  const priority = priorityFilter.value;

  return tasks.filter((task) => {
    const matchesSearch =
      !searchTerm ||
      task.title.toLowerCase().includes(searchTerm) ||
      (task.description && task.description.toLowerCase().includes(searchTerm));

    const matchesStatus =
      status === "all" ||
      (status === "completed" && task.completed) ||
      (status === "pending" && !task.completed);

    const matchesPriority = priority === "all" || task.priority === priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });
}

function getSortedTasks(filteredTasks) {
  const sortedTasks = [...filteredTasks];
  const sortValue = sortSelect.value;

  sortedTasks.sort((a, b) => {
    switch (sortValue) {
      case "newest":
        return new Date(b.createdAt) - new Date(a.createdAt);
      case "oldest":
        return new Date(a.createdAt) - new Date(b.createdAt);
      case "title-az":
        return a.title.localeCompare(b.title, "ka");
      case "title-za":
        return b.title.localeCompare(a.title, "ka");
      case "due-date": {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      case "priority":
        return (PRIORITY_ORDER[b.priority] || 0) - (PRIORITY_ORDER[a.priority] || 0);
      default:
        return 0;
    }
  });

  return sortedTasks;
}
