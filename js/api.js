// API — მონაცემების მიღება გარე API-დან
function transformApiTodo(todo) {
  return {
    id: `api-${todo.id}`,
    title: todo.title,
    description: "API-დან მიღებული დავალება",
    priority: "low",
    completed: todo.completed,
    createdAt: new Date().toISOString(),
    dueDate: "",
    source: "api"
  };
}

function isApiTaskExists(apiId) {
  return tasks.some(
    (t) => String(t.id) === apiId || (t.source === "api" && t.id === apiId)
  );
}

async function fetchApiTasks() {
  const originalText = fetchApiBtn.textContent;
  fetchApiBtn.disabled = true;
  fetchApiBtn.textContent = "იტვირთება...";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("მონაცემების მიღება ვერ მოხერხდა");
    }

    const data = await response.json();
    let addedCount = 0;

    for (const todo of data) {
      const apiId = `api-${todo.id}`;

      if (!isApiTaskExists(apiId)) {
        tasks.push(transformApiTodo(todo));
        addedCount++;
      }
    }

    if (addedCount > 0) {
      saveTasksToLocalStorage();
      renderTasks();
      showNotification(`${addedCount} API დავალება წარმატებით ჩაიტვირთა`);
    } else {
      showNotification("ახალი API დავალებები არ არის — ყველა უკვე ჩატვირთულია", "info");
    }
  } catch (error) {
    console.error(error);
    showNotification("API მონაცემების ჩატვირთვა ვერ მოხერხდა", "error");
  } finally {
    fetchApiBtn.disabled = false;
    fetchApiBtn.textContent = originalText;
  }
}
