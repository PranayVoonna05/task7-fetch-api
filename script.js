const userContainer = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reloadBtn");

async function fetchUserData() {
    userContainer.innerHTML = "<p>Loading data...</p>";
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) throw new Error(HTTP Error: ${response.status});
        const users = await response.json();
        displayUsers(users);
    } catch (error) {
        userContainer.innerHTML = <p style="color:red;">Failed to fetch data. Please check your connection.</p>;
        console.error("Error:", error);
    }
}

function displayUsers(users) {
    userContainer.innerHTML = "";
    users.forEach(user => {
        const div = document.createElement("div");
        div.classList.add("user-card");
        div.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
        `;
        userContainer.appendChild(div);
    });
}

reloadBtn.addEventListener("click", fetchUserData);
fetchUserData();