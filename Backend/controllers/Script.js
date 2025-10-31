const Transcripts=require("../models/transcripts.js");

const Script = async (req, res) => {
  const { transcript } = req.body;

  if (!transcript) {
    return res.status(400).json({ error: "No transcript provided" });
  }

  try {
    const newTranscript = new Transcripts({ transcript });
    await newTranscript.save();
    console.log("Saved transcript:", newTranscript);
    res.status(201).json({ message: "Transcript created successfully" });
  } catch (err) {
    console.error("DB error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

module.exports= Script;
