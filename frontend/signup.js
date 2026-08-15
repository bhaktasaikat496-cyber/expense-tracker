const signupForm =
    document.getElementById("signupForm");

const message =
    document.getElementById("message");

signupForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value;

        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;

        if (password.length < 4) {
            message.style.color = "red";

            message.textContent =
                "Password must be at least 4 characters.";

            return;
        }

        try {
            const response = await fetch(
                "/signup",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name: name,
                        email: email,
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                message.style.color = "red";
                message.textContent = data.message;
                return;
            }

            message.style.color = "green";
            message.textContent = "Signup successful!";

            setTimeout(function () {
                window.location.href = "login.html";
            }, 1000);

        } catch (error) {
            console.error(error);

            message.style.color = "red";
            message.textContent =
                "Cannot connect to the server.";
        }
    }
);