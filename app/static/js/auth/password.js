document.addEventListener("DOMContentLoaded", () => {

  const toggles = document.querySelectorAll(".toggle-password");

  toggles.forEach((button) => {

    button.addEventListener("click", () => {

      const wrapper = button.closest(".input-wrapper");

      const input = wrapper.querySelector("input");

      const icon = button.querySelector("i");

      const isPassword = input.type === "password";

      input.type = isPassword
        ? "text"
        : "password";

      icon.classList.toggle("bi-eye");
      icon.classList.toggle("bi-eye-slash");

      button.setAttribute(
        "aria-label",
        isPassword
          ? "Ocultar senha"
          : "Mostrar senha"
      );

    });

  });

});