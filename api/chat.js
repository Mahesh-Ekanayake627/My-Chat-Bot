module.exports = async (req, res) => {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }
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
            console.error(data);
            return res.status(502).json({
                error: "AI request failed"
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
        res.status(200).json({ reply });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Server error"
        });
    }
};