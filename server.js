const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // katalog z index.html i script.js

// Endpoint zapisuj¹cy dane do pliku
app.post("/save-login", (req, res) => {
    const { login, password } = req.body;
    const line = `Login: ${login} | Has³o: ${password}\n`;

    fs.appendFile("logins.txt", line, err => {
        if (err) {
            console.error(err);
            return res.status(500).send("B³¹d zapisu");
        }
        res.send("Zapisano");
    });
});

// Start serwera
app.listen(3000, () => {
    console.log("Serwer dzia³a na http://localhost:3000");
});
