document.addEventListener("DOMContentLoaded", () => {

  const passwordInput =
    document.querySelector("[data-password='true']");

  const confirmInput =
    document.querySelector("[data-confirm-password='true']");

  if (!passwordInput || !confirmInput) return;

  passwordInput.addEventListener("input", validatePasswords);

  confirmInput.addEventListener("input", validatePasswords);

});

function validatePasswords() {

  const password =
    document.querySelector("[data-password='true']");

  const confirm =
    document.querySelector("[data-confirm-password='true']");

  if (!password || !confirm) return;

  removeConfirmState(confirm);

  if (!confirm.value.trim()) return;

  if (password.value !== confirm.value) {

    confirm.classList.add("is-invalid");

    createFeedback(
      confirm,
      "As senhas não coincidem."
    );

    return;

  }

  confirm.classList.add("is-valid");

}

function createFeedback(input, message) {

  let feedback =
    input.parentElement.parentElement.querySelector(".invalid-feedback");

  if (!feedback) {

    feedback = document.createElement("div");

    feedback.className =
      "invalid-feedback d-block";

    input.parentElement.parentElement.appendChild(feedback);

  }

  feedback.textContent = message;

}

function removeConfirmState(input) {

  input.classList.remove("is-valid");
  input.classList.remove("is-invalid");

  const feedback =
    input.parentElement.parentElement.querySelector(".invalid-feedback");

  if (feedback) {
    feedback.remove();
  }

}