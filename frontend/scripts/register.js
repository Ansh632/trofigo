import { registerUser } from "./auth-api.js";
function initializeRegisterForm() {
  const registerForm = document.querySelector('.js-register-form');

  registerForm.addEventListener('submit', (event) => {

    event.preventDefault();

    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;
    const confirmPassword = document.querySelector('#confirm-password').value;
    const errorMessage = document.querySelector('.js-error-message');

    errorMessage.textContent = '';


    if (password !== confirmPassword) {
      errorMessage.textContent = 'Passwords do not match.';
      return;
    }

    const userData = {
      name,
      email,
      password
    };

    registerUser(userData);
  });
}

initializeRegisterForm();