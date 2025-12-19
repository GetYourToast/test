import express from "express";
import cors from "cors";
import { generateAffirmation } from "./grok.js";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate", async (req, res) => {
  try {
    const { description, previous } = req.body;

    console.log("Incoming request:", { description, previous });

    const message = await generateAffirmation(
      description,
      previous || []
    );

    res.json({ message });
  } catch (err) {
    console.error("BACKEND ERROR:", err);
    res.status(500).json({
      error: "Affirmation generation failed",
      details: err.message
    });
  }
});

const PORT = process.env.PORT || 7050;

app.listen(PORT || 7050, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});