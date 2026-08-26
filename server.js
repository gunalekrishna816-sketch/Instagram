const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/api/login", (req, res) => {
    const { username, password } = req.body;

    // Safe demo: credentials store ya log nahi kiye ja rahe
    if (!username || !password) {
        return res.status(400).json({
            success: false,
            message: "Username and password are required"
        });
    }

    // Demo-only response
    if (username === "testuser" && password === "test123") {
        return res.json({
            success: true,
            message: "Demo login successful"
        });
    }

    return res.status(401).json({
        success: false,
        message: "Invalid demo credentials"
    });
});

app.listen(PORT, () => {
    console.log(`Demo server running at http://localhost:${PORT}`);
});