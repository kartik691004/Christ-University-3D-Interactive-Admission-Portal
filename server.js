require("dotenv").config();
const express = require("express");
const cors = require("cors");
const Datastore = require("nedb-promises");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files (like index.html)
app.use(express.static(__dirname));

// Route mapping for the home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Database setup (NeDB is a 100% JS MongoDB API clone)
const dbPath = path.join(__dirname, "leads.db");
const db = Datastore.create({ filename: dbPath, autoload: true });

// API Route: Create a Lead
app.post("/api/leads", async (req, res) => {
  try {
    const { name, email, program } = req.body;
    
    if (!name || !email || !program) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newLead = {
      name,
      email,
      program,
      createdAt: new Date()
    };

    const insertedLead = await db.insert(newLead);
    console.log("New Lead Saved:", insertedLead);
    
    res.status(201).json({ message: "Lead created successfully", data: insertedLead });
  } catch (error) {
    console.error("Database Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// API Route: Get All Leads (for admin view)
app.get("/api/leads", async (req, res) => {
  try {
    const allLeads = await db.find({}).sort({ createdAt: -1 });
    res.status(200).json(allLeads);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend Server running on http://localhost:${PORT}`);
  console.log('Database initialized successfully. 0 errors expected.');
});
