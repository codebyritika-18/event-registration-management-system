
const registrationForm = document.getElementById("registrationForm");
const message = document.getElementById("message");

registrationForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const registrationData = {
        studentName: document.getElementById("studentName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        collegeName: document.getElementById("collegeName").value,
        department: document.getElementById("department").value,
        yearOfStudy: Number(document.getElementById("yearOfStudy").value),
        eventName: document.getElementById("eventName").value
    };

    try {

        // Get CSRF token
        const csrfResponse = await fetch("/csrf");

        if (!csrfResponse.ok) {
            throw new Error("Unable to get CSRF token");
        }

        const csrfData = await csrfResponse.json();

        // Send registration details
        const response = await fetch("/api/registrations", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                [csrfData.headerName]: csrfData.token
            },
            body: JSON.stringify(registrationData)
        });

        if (response.ok) {

            const result = await response.json();

            message.textContent =
                "Registration successful! Your Registration ID is " + result.id;

            message.style.color = "green";

            registrationForm.reset();

        } else {

            message.textContent =
                "Registration failed. Please check your details.";

            message.style.color = "red";
        }

    } catch (error) {

        message.textContent =
            "Unable to connect to the server. Please try again.";

        message.style.color = "red";

        console.error(error);
    }
});
