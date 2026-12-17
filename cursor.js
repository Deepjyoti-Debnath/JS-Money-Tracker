const cursor = document.querySelector(".cursor");
const slide = document.querySelector(".slide");

window.addEventListener("pointermove", function (event) {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
});

if (slide) {
    slide.addEventListener("pointerenter", function () {
        cursor.style.backgroundColor = "#fff";
    });

    slide.addEventListener("pointerleave", function () {
        cursor.style.backgroundColor = "#7449d1";
    });
}

let form = document.querySelector(".signin-form")

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const signUpName = document.querySelector("#signupName");

        if (signUpName) {
            const signUpEmail = document.querySelector("#signupEmail");
            const signUpPassword = document.querySelector("#signupPassword");
            const nameError = document.querySelector("#nameError");
            const emailError = document.querySelector("#emailError");
            const passwordError = document.querySelector("#passwordError");
            const nameRegex = /^[A-Za-z ]{2,30}$/;
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

            nameError.textContent = "";
            emailError.textContent = "";
            passwordError.textContent = "";

            if (!nameRegex.test(signUpName.value.trim())) {
                nameError.textContent = "Enter a valid name (2-30 letters)";
            }

            if (!emailRegex.test(signUpEmail.value.trim())) {
                emailError.textContent = "Enter a valid email address";
            }

            if (!passwordRegex.test(signUpPassword.value)) {
                passwordError.textContent = "Use 8+ characters with uppercase, lowercase, number, and symbol";
            }

            return;
        }

        const email = document.querySelector("#email");
        const password = document.querySelector("#password");
        const resultMessage = document.querySelector(".resultMessage");

        if (!email || !password || !resultMessage) {
            return;
        }

        resultMessage.textContent = "";

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

        if (!emailRegex.test(email.value)) {
            resultMessage.textContent = "Please enter a valid email id";
        } else if (!passwordRegex.test(password.value)) {
            resultMessage.textContent = "Please enter your password correctly";
        }
    });
}



