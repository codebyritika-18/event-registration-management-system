
const registrationTable = document.getElementById("registrationTable");
const totalRegistrations = document.getElementById("totalRegistrations");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");

let registrations = [];

// Fetch registrations from Spring Boot
async function loadRegistrations() {

    try {

        const response = await fetch("/api/registrations");

        if (!response.ok) {
            throw new Error("Failed to fetch registrations");
        }

        registrations = await response.json();

        totalRegistrations.textContent = registrations.length;

        displayRegistrations(registrations);

        message.textContent = "";

    } catch (error) {

        message.textContent = "Unable to load registrations.";

        console.error(error);
    }
}

// Display registrations in the table
function displayRegistrations(data) {

    registrationTable.innerHTML = "";

    if (data.length === 0) {

        registrationTable.innerHTML = `
            <tr>
                <td colspan="9">No registrations found.</td>
            </tr>
        `;

        return;
    }

    data.forEach(registration => {

        const row = document.createElement("tr");

        const values = [
            registration.id,
            registration.studentName,
            registration.email,
            registration.phone,
            registration.collegeName,
            registration.department,
            registration.yearOfStudy,
            registration.eventName
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.style.backgroundColor = "#dc2626";
        deleteButton.style.color = "white";
        deleteButton.style.border = "none";
        deleteButton.style.padding = "8px 12px";
        deleteButton.style.borderRadius = "5px";
        deleteButton.style.cursor = "pointer";
        
        deleteButton.addEventListener("click", function() {
            deleteRegistration(registration.id);
        });
        
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        registrationTable.appendChild(row);
    });
}

// Search registrations
searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const filteredRegistrations = registrations.filter(registration =>

        registration.studentName.toLowerCase().includes(searchValue) ||

        registration.email.toLowerCase().includes(searchValue)

    );

    displayRegistrations(filteredRegistrations);
});

// Load data when dashboard opens
loadRegistrations();
async function deleteRegistration(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this registration?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`/api/registrations/${id}`, {
            method: "DELETE"
        });

        if (response.ok) {

            alert("Registration deleted successfully!");

            loadRegistrations();

        } else {

            alert("Unable to delete registration.");

        }

    } catch (error) {

        alert("Server connection failed.");

        console.error(error);
    }
}
const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", async function() {

    try {

        const csrfResponse = await fetch("/csrf");
        const csrfData = await csrfResponse.json();

        const response = await fetch("/logout", {
            method: "POST",
            headers: {
                [csrfData.headerName]: csrfData.token
            }
        });

        if (response.ok || response.redirected) {
            window.location.href = "/login.html";
        } else {
            alert("Unable to logout. Please try again.");
        }

    } catch (error) {

        alert("Server connection failed.");
        console.error(error);

    }
});