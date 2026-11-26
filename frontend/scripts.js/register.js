
const registerForm = document.querySelector('.js-register-form');

registerForm.addEventListener('submit', (event) => {

  event.preventDefault();

  const password = document.querySelector('#password').value;

  const confirmPassword = document.querySelector('#confirm-password').value;

  const errorMessage = document.querySelector('.js-error-message');

  errorMessage.textContent = '';

  if (password !== confirmPassword) {
    errorMessage.textContent = 'Passwords do not match.';
    return;
  }

  console.log('Frontend validation successful!');

});
