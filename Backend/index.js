const express = require("express");
const dotenv = require("dotenv");
const pdf = require("pdf-parse");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs"); // only once
const path = require("path");
const dbconnection = require("./db/db.js");
const Script = require("./controllers/Script.js");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Uploads folder
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// 📄 Parse TXT
app.post("/api/parse-txt", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const filePath = path.join(uploadDir, req.file.filename);
    const text = await fs.promises.readFile(filePath, "utf8"); // async read
    await fs.promises.unlink(filePath);

    res.json({ text });
  } catch (err) {
    console.error("Error reading TXT file:", err.message);
    res.status(500).json({ error: "Failed to read TXT file" });
  }
});

// 📄 Parse PDF
app.post("/api/parse-pdf", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const filePath = path.join(uploadDir, req.file.filename);
    const dataBuffer = fs.readFileSync(filePath); // sync read for pdf-parse
    const data = await pdf(dataBuffer);
    fs.unlinkSync(filePath);

    res.json({ text: data.text });
  } catch (err) {
    console.error("Error parsing PDF:", err.message);
    res.status(500).json({ error: "Failed to parse PDF" });
  }
});

// 🧠 Other route
app.post("/api/upload", upload.single("file"), Script);

app.get("/", (req, res) => {
  res.send("Backend connected!");
});

app.listen(PORT, () => {
  dbconnection();
  console.log(`Server running on port ${PORT}`);
});
