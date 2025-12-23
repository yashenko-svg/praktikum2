document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const errorMessage = document.getElementById("errorMessage");

    if (!firstName.value.trim() || 
        !lastName.value.trim() || 
        !email.value.trim() || 
        !password.value.trim()) {

        errorMessage.style.color = "red";
        errorMessage.textContent = "Усі поля повинні бути заповнені!";
        return;
    }

    errorMessage.style.color = "green";
    errorMessage.textContent = "Реєстрація пройшла успішно 🎉";

    // очищення форми
    firstName.value = "";
    lastName.value = "";
    email.value = "";
    password.value = "";
});
