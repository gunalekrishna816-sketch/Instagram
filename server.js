const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Please enter username and password");
        return;
    }

    try {
        // Same Render server ko request jayegi
        const response = await fetch("/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            alert("Demo Login Successful!");
        } else {
            alert(data.message || "Demo Login Failed");
        }

    } catch (error) {
        console.error("Login error:", error);
        alert("Could not connect to the demo server");
    }
});
