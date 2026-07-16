// DOM Elements — HTML ელემენტების მითითებები
const taskForm = document.querySelector("#taskForm");
const taskTitleInput = document.querySelector("#taskTitle");
const taskDescriptionInput = document.querySelector("#taskDescription");
const taskPriorityInput = document.querySelector("#taskPriority");
const taskDueDateInput = document.querySelector("#taskDueDate");
const titleError = document.querySelector("#titleError");
const descriptionError = document.querySelector("#descriptionError");
const dueDateError = document.querySelector("#dueDateError");

const searchInput = document.querySelector("#searchInput");
const statusFilter = document.querySelector("#statusFilter");
const priorityFilter = document.querySelector("#priorityFilter");
const sortSelect = document.querySelector("#sortSelect");

const tasksList = document.querySelector("#tasksList");
const notification = document.querySelector("#notification");
const currentDateTime = document.querySelector("#currentDateTime");

const statTotal = document.querySelector("#statTotal");
const statCompleted = document.querySelector("#statCompleted");
const statPending = document.querySelector("#statPending");
const statOverdue = document.querySelector("#statOverdue");

const fetchApiBtn = document.querySelector("#fetchApiBtn");
const markAllBtn = document.querySelector("#markAllBtn");
const clearCompletedBtn = document.querySelector("#clearCompletedBtn");
const clearAllBtn = document.querySelector("#clearAllBtn");

const editModal = document.querySelector("#editModal");
const editForm = document.querySelector("#editForm");
const editTaskId = document.querySelector("#editTaskId");
const editTitle = document.querySelector("#editTitle");
const editDescription = document.querySelector("#editDescription");
const editPriority = document.querySelector("#editPriority");
const editDueDate = document.querySelector("#editDueDate");
const editTitleError = document.querySelector("#editTitleError");
const editDescriptionError = document.querySelector("#editDescriptionError");
const editDueDateError = document.querySelector("#editDueDateError");
const closeModalBtn = document.querySelector("#closeModalBtn");
const cancelEditBtn = document.querySelector("#cancelEditBtn");
