document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("feedback-form");
  const inputs = form.querySelectorAll(".form__input");
  const checkbox = document.getElementById("form-checkbox");

  const patterns = {
    name: /^[a-zA-Zа-яА-ЯёЁ\s]{2,30}$/, // Только буквы и пробелы, 2-30 символов
    tel: /^\+?[0-9\-\s]{10,15}$/, // Цифры, пробелы, дефисы, от 10 до 15 символов
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ // Email-валидатор
  };

  function validateInput(input) {
    const type = input.dataset.type;
    const pattern = patterns[type];
    if (pattern) {
      if (input.value.trim() === "") {
        input.classList.remove("success", "error");
      } else if (pattern.test(input.value.trim())) {
        input.classList.remove("error");
        input.classList.add("success");
      } else {
        input.classList.remove("success");
        input.classList.add("error");
      }
    }
  }

  inputs.forEach(input => {
    input.addEventListener("input", () => validateInput(input));
  });

  form.addEventListener("submit", (event) => {
    let isValid = true;
    inputs.forEach(input => {
      validateInput(input);
      if (!input.classList.contains("success")) {
        isValid = false;
      }
    });

    if (!checkbox.checked) {
      isValid = false;
      alert("Необходимо принять пользовательское соглашение!");
    }

    if (!isValid) {
      event.preventDefault();
      alert("Пожалуйста, исправьте ошибки в форме!");
    }
  });
});