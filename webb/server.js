import express from "express";
import pkg from "pg";
import cors from "cors";

const { Pool } = pkg;
const app = express();
app.use(express.json());
app.use(cors());

// ⬇️ Replace with your Neon connection string
const pool = new Pool({
  connectionString: "postgresql://neondb_owner:npg_nyk9U6NvOrgq@ep-holy-morning-a1h2e0t3-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
});

app.post("/add-user", async (req, res) => {
  try {
    const { name, age } = req.body;

    await pool.query(
      "INSERT INTO users (name, age) VALUES ($1, $2)",
      [name, age]
    );

    res.json({ message: "User added successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error adding user" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
