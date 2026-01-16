/*************** header *********************/

const weekdayDiv = document.getElementById("weekday");
const dateDiv = document.getElementById("date");

const now = new Date();

// День недели
const weekday = now.toLocaleDateString("ru-RU", {
  weekday: "long",
});

// День + месяц
const dayMonth = now.toLocaleDateString("ru-RU", {
  day: "numeric",
  month: "long",
});

weekdayDiv.textContent = weekday.charAt(0).toUpperCase() + weekday.slice(1);
dateDiv.textContent = dayMonth;

/****************** КНОПКИ  ********************/

// Текущий фильтр
let currentFilter = "all";

// Функция при клике по любой кнопке:
function splitButtonClickHandler(clickedButton) {
  const splitButtons = document.querySelectorAll(".split-button__button");

  splitButtons.forEach((button) =>
    button.classList.remove("split-button__button--active")
  );

  clickedButton.classList.add("split-button__button--active");

  // Определяем какой фильтр выбран
  if (clickedButton.id === "filter-all") {
    currentFilter = "all";
  } else if (clickedButton.id === "filter-active") {
    currentFilter = "active";
  } else if (clickedButton.id === "filter-done") {
    currentFilter = "done";
  }

  // Перерисовываем список с учетом фильтра
  renderTodos();
}

/*********************************************************/
/************** Получение элементов ******************/

const getTodos = () => {
  const localStorageTodos = JSON.parse(localStorage.getItem("todosStorage"));
  return localStorageTodos;
};

// ===== Рендер элементов:

const renderTodos = () => {
  const localStorageTodos = JSON.parse(localStorage.getItem("todosStorage"));
  if (localStorageTodos && Array.isArray(localStorageTodos)) {
    const container = document.querySelector("#todo-list");
    container.innerHTML = "";

    // Фильтруем задачи в зависимости от выбранного фильтра
    const filteredTodos = localStorageTodos.filter((todo) => {
      if (currentFilter === "all") return true;
      if (currentFilter === "active") return !todo.done;
      if (currentFilter === "done") return todo.done;
      return true;
    });

    // Отображаем отфильтрованные задачи
    filteredTodos.forEach((todo) => {
      const startDate = new Date(todo.startDate).toLocaleString("ru-RU", {
        day: "numeric",
        month: "long",
        hour: "numeric",
        minute: "numeric",
      });
      const id = todo.id;

      container.insertAdjacentHTML(
        "beforeend",
        `
        <li class="todo-block">
        <label class="checkbox" for="${id}"
        onclick="toggleTodoDone('${id}')">
        <input type="checkbox" name="${id}" id="${id}" ${
          todo.done ? "checked" : ""
        }/>
        <span class="material-symbols-rounded checkbox__check-icon">
        check
        </span>
        </label>
        <div class="todo-block__data">
        <p class="todo-block__date">${startDate}</p>
        <h3 class="todo-block__title">${todo.description}</h3>
        </div>
        </li>
        `
      );
    });
  }
};

/************** Создание элемента ******************/

const createTodo = (e) => {
  e.preventDefault();
  const startDate = document.querySelector("#startDate").value;
  const description = document.querySelector("#description").value;
  const localStorageTodos = getTodos();

  const newTodo = {
    id: "todo_" + Math.random().toString(16).slice(2),
    createdAt: new Date(),
    startDate,
    description,
    done: false,
  };

  if (localStorageTodos && Array.isArray(localStorageTodos)) {
    localStorageTodos.push(newTodo);
    localStorage.setItem("todosStorage", JSON.stringify(localStorageTodos));
  } else {
    localStorage.setItem("todosStorage", JSON.stringify([newTodo]));
  }

  // Очищаем форму
  document.querySelector("#create-form").reset();

  renderTodos();
};

/*************** Редактирование элемента: ****************/

const toggleTodoDone = (todoId) => {
  const localStorageTodos = getTodos();
  if (localStorageTodos && Array.isArray(localStorageTodos)) {
    const todoIndex = localStorageTodos.findIndex((todo) => todo.id === todoId);
    localStorageTodos[todoIndex].done = !localStorageTodos[todoIndex].done;
    localStorage.setItem("todosStorage", JSON.stringify(localStorageTodos));
  }
  renderTodos();
};

/************* Удаление элемента: ****************/

const deleteTodo = (todoId) => {
  const localStorageTodos = getTodos();
  if (localStorageTodos && Array.isArray(localStorageTodos)) {
    const newTodos = localStorageTodos.filter((todo) => todo.id !== todoId);
    localStorage.setItem("todosStorage", JSON.stringify(newTodos));
  }
  renderTodos();
};

/*********************************************************/
