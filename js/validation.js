// Validation — ფორმის ვალიდაცია
function clearFormErrors(formType) {
  if (formType === "add") {
    titleError.textContent = "";
    descriptionError.textContent = "";
    dueDateError.textContent = "";
    taskTitleInput.classList.remove("error");
    taskDescriptionInput.classList.remove("error");
    taskDueDateInput.classList.remove("error");
  } else {
    editTitleError.textContent = "";
    editDescriptionError.textContent = "";
    editDueDateError.textContent = "";
    editTitle.classList.remove("error");
    editDescription.classList.remove("error");
    editDueDate.classList.remove("error");
  }
}

function validateTaskForm(title, description, dueDate, formType = "add") {
  let isValid = true;
  const trimmedTitle = title.trim();
  const trimmedDescription = description.trim();

  clearFormErrors(formType);

  const titleErrorEl = formType === "add" ? titleError : editTitleError;
  const descErrorEl = formType === "add" ? descriptionError : editDescriptionError;
  const dateErrorEl = formType === "add" ? dueDateError : editDueDateError;
  const titleEl = formType === "add" ? taskTitleInput : editTitle;
  const descEl = formType === "add" ? taskDescriptionInput : editDescription;
  const dateEl = formType === "add" ? taskDueDateInput : editDueDate;

  if (!trimmedTitle) {
    titleErrorEl.textContent = "სათაური აუცილებელია";
    titleEl.classList.add("error");
    isValid = false;
  } else if (trimmedTitle.length < 3) {
    titleErrorEl.textContent = "სათაური უნდა შეიცავდეს მინიმუმ 3 სიმბოლოს";
    titleEl.classList.add("error");
    isValid = false;
  } else if (trimmedTitle.length > 100) {
    titleErrorEl.textContent = "სათაური არ უნდა აღემატებოდეს 100 სიმბოლოს";
    titleEl.classList.add("error");
    isValid = false;
  }

  if (trimmedDescription.length > 300) {
    descErrorEl.textContent = "აღწერა არ უნდა აღემატებოდეს 300 სიმბოლოს";
    descEl.classList.add("error");
    isValid = false;
  }

  if (dueDate) {
    const today = new Date(getTodayDateString());
    const selected = new Date(dueDate);
    today.setHours(0, 0, 0, 0);
    selected.setHours(0, 0, 0, 0);

    if (selected < today) {
      dateErrorEl.textContent = "დასრულების თარიღი არ შეიძლება იყოს წარსულში";
      dateEl.classList.add("error");
      isValid = false;
    }
  }

  return isValid;
}
