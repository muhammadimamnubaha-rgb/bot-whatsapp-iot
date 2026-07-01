const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const TOKEN = "4FUqmnVAS9FHoMmXvCWU";

// webhook dari Fonnte
app.post("/webhook", async (req, res) => {
    try {
        const sender = req.body.sender;
        const message = (req.body.message || "").toLowerCase();

        let reply = "";

        if (message.includes("halo")) {
            reply = "Halo 👋 Selamat datang di jasa IoT kami.\n\nKetik:\n1️⃣ Info layanan\n2️⃣ Harga\n3️⃣ Konsultasi";
        } 
        else if (message === "1") {
            reply = "Kami menyediakan:\n✅ Smart Home\n✅ Monitoring IoT\n✅ Sistem berbasis Web & Mobile";
        } 
        else if (message === "2") {
            reply = "Harga tergantung kebutuhan.\nSilakan jelaskan proyek Anda ya 😊";
        } 
        else if (message === "3") {
            reply = "Silakan kirim detail kebutuhan Anda, tim kami akan membantu 👍";
        } 
        else {
            reply = "Maaf, format tidak dikenali.\nKetik *halo* untuk mulai.";
        }

        await axios.post("https://api.fonnte.com/send", {
            target: sender,
            message: reply
        }, {
            headers: {
                Authorization: TOKEN
            }
        });

        res.send("OK");

    } catch (error) {
        console.log(error.message);
        res.status(500).send("Error");
    }
});

// WAJIB untuk Render
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server jalan di port " + PORT);
});