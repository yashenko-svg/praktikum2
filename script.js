document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMessage = document.getElementById("errorMessage");

    // Перевірка на заповненість
    if (!firstName || !lastName || !email || !password) {
        errorMessage.style.color = "red";
        errorMessage.textContent = "Усі поля обовʼязкові для заповнення!";
        return;
    }

    // Перевірка email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        errorMessage.style.color = "red";
        errorMessage.textContent = "Введіть коректну електронну адресу!";
        return;
    }

    // Перевірка пароля
    if (password.length < 6) {
        errorMessage.style.color = "red";
        errorMessage.textContent = "Пароль має містити щонайменше 6 символів!";
        return;
    }

    // Успішна перевірка
    errorMessage.style.color = "green";
    errorMessage.textContent = "Реєстрація успішна!";
});
