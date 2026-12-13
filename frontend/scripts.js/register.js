function initializeRegisterForm() {
  const registerForm = document.querySelector('.js-register-form');

  registerForm.addEventListener('submit', (event) => {

    event.preventDefault();

    // 1. Collect form values
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;
    const confirmPassword = document.querySelector('#confirm-password').value;

    // 2. Get error message element
    const errorMessage = document.querySelector('.js-error-message');

    errorMessage.textContent = '';

    // 3. Validate password confirmation
    if (password !== confirmPassword) {
      errorMessage.textContent = 'Passwords do not match.';
      return;
    }

    // 4. Prepare registration data
    const userData = {
      name,
      email,
      password
    };

    // Next: Send userData to the backend using registerUser()
  });
}

initializeRegisterForm();