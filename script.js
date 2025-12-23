document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMessage = document.getElementById("errorMessage");

    if (!firstName || !lastName || !email || !password) {
        errorMessage.style.color = "red";
        errorMessage.textContent = "Будь ласка, заповніть усі поля!";
        return;
    }

    errorMessage.style.color = "green";
    errorMessage.textContent = "Форма успішно відправлена!";
});
