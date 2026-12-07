const express = require("express");
require("dotenv").config();
const app = express();
app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {

    try {
        const userMessage = req.body.message;
        if (!userMessage || !userMessage.trim()) {
            return res.status(400).json({
                error: "Message is required"
            });
        }

        const response = await fetch(
            "https://api.groq.com/openai/v1/responses",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "openai/gpt-oss-20b",
                    input: userMessage
                })
            }
        );

        const data = await response.json();
        if (!response.ok) {
            console.log("Status:", response.status);
            console.log("Error details:", data);

            return res.status(response.status).json({
                error: data
            });
        }
        const reply = (data.output || [])
            .flatMap(item => item.content || [])
            .filter(item => item.type === "output_text")
            .map(item => item.text)
            .join("\n");

        if (!reply) {
            return res.status(502).json({
                error: "No AI response received"
            });
        }
        res.json({ reply });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Server error"
        });
    }
});
const PORT = process.env.PORT || 3000;
<<<<<<< HEAD

=======
>>>>>>> 4a5fa707fce3ab6d20b656b0d609a0177cdd648e
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
