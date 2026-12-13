
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {

        // Get CSRF token
        const csrfResponse = await fetch("/csrf");

        if (!csrfResponse.ok) {
            throw new Error("Unable to get CSRF token");
        }

        const csrfData = await csrfResponse.json();

        // Prepare login data
        const formData = new URLSearchParams();

        formData.append("username", username);
        formData.append("password", password);

        // Send login request
        const response = await fetch("/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                [csrfData.headerName]: csrfData.token
            },
            body: formData,
            redirect: "follow"
        });

        if (response.redirected &&
            new URL(response.url).pathname === "/admin.html") {

            window.location.href = "/admin.html";

        } else {

            message.textContent = "Invalid username or password.";
            message.style.color = "red";
        }

    } catch (error) {

        message.textContent = "Unable to connect to server.";
        message.style.color = "red";

        console.error(error);
    }
});
