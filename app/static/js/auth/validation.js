document.addEventListener("DOMContentLoaded", () => {

  const forms = document.querySelectorAll("[data-validate]");

  forms.forEach((form) => {

    const inputs = form.querySelectorAll(".form-control");

    inputs.forEach((input) => {

      input.addEventListener("blur", () => {

  if (input.value.trim() !== "") {
    validateField(input);
    }

    });

    input.addEventListener("input", () => {

    if (
        input.classList.contains("is-invalid") ||
        input.classList.contains("is-valid")
    ) {
        validateField(input);
    }

    });

    });

    form.addEventListener("submit", (event) => {

      let formValid = true;

      inputs.forEach((input) => {

        const valid = validateField(input);

        if (!valid) {
          formValid = false;
        }

      });

      if (!formValid) {
        event.preventDefault();
        event.stopPropagation();
      }

    });

  });

});

function validateField(input) {

  const value = input.value.trim();

  let valid = true;

  removeValidationState(input);

  // REQUIRED

  if (input.hasAttribute("required") && !value) {
    setInvalid(input, "Este campo é obrigatório.");
    return false;
  }

  // EMAIL

  if (input.type === "email" && value) {

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(value)) {
      setInvalid(input, "Digite um e-mail válido.");
      return false;
    }

  }

  // PASSWORD

  if (
    input.type === "password" && value
    && input.dataset.validatePassword === "true"
  ) {

    if (value.length < 8) {
      setInvalid(input, "A senha deve ter pelo menos 8 caracteres.");
      return false;
    }

  }

  setValid(input);

  return valid;

}

function setInvalid(input, message) {

  input.classList.add("is-invalid");

  let feedback =
    input.parentElement.parentElement.querySelector(".invalid-feedback");

  if (!feedback) {

    feedback = document.createElement("div");

    feedback.className = "invalid-feedback d-block";

    input.parentElement.parentElement.appendChild(feedback);

  }

  feedback.textContent = message;

}

function setValid(input) {

  input.classList.add("is-valid");

}

function removeValidationState(input) {

  input.classList.remove("is-valid");
  input.classList.remove("is-invalid");

  const feedback =
    input.parentElement.parentElement.querySelector(".invalid-feedback");

  if (feedback) {
    feedback.remove();
  }

}