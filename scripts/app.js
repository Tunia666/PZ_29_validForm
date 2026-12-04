const loginForm = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const formStatus = document.getElementById('form-status');

loginForm.addEventListener('submit', function (event) {
  event.preventDefault();


  emailError.textContent = '';
  passwordError.textContent = '';
  formStatus.textContent = '';
  emailInput.classList.remove('error');
  passwordInput.classList.remove('error');

  let isFormValid = true;

  const emailValue = emailInput.value.trim();
  const passwordValue = passwordInput.value.trim();


  if (!emailValue) {
    emailError.textContent = 'Поле Электронная почта обязательно';
    emailInput.classList.add('error'); 
    isFormValid = false;
  } else if (!validateEmail(emailValue)) {
    emailError.textContent = 'Введите корректный адрес почты.';
    emailInput.classList.add('error'); 
    isFormValid = false;
  }

  if (!passwordValue) {
    passwordError.textContent = 'Поле Пароль обязательно для заполнения';
    passwordInput.classList.add('error'); 
    isFormValid = false;
  } else if (passwordValue.length < 8) {
    passwordError.textContent = 'Пароль:минимум 8 символов, буква и цифра.';
    passwordInput.classList.add('error');
    isFormValid = false;
  }

  if (isFormValid) {
    formStatus.textContent = 'Авторизация прошла успешно!';
    formStatus.style.color = '#28a745';
    console.log('Данные отправлены:', { email: emailValue, password: passwordValue });
  } else {
    formStatus.textContent = 'Форма не отправлена, исправьте выделенные поля.';
    formStatus.style.color = '#dc3545';
  }
});

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}