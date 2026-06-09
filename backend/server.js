console.log("SERVER FILE LOADED");
const { Pool } = require("pg");
const express = require("express");
const cors = require("cors");

const app = express();
app.get("/hello", (req, res) => {
  res.send("HELLO ROUTE WORKING");
});
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "mental_health_db",
  password: "Anliax0x0",
  port: 5432,
});

pool.connect()
  .then(() => {
    console.log("PostgreSQL Connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Mental Health Backend Running");
});

app.post("/survey", async (req, res) => {
  try {

    const {
        age,
        gender,
        sleepHours,
        stressLevel,
        moodRating
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO survey_responses
      (age, gender, sleep_hours, stress_level,mood_rating)
      VALUES ($1, $2, $3, $4,$5)
      RETURNING *
      `,
      [
        age,
        gender,
        sleepHours,
        stressLevel,
        moodRating
      ]
    );

    res.status(201).json({
      message: "Data Saved",
      data: result.rows[0]
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Server Error"
    });

  }
});
app.get("/responses", async (req, res) => {
  try {

    const result = await pool.query(
      "SELECT * FROM survey_responses ORDER BY id DESC"
    );

    res.json(result.rows);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Server Error"
    });

  }
});
app.get("/test", (req, res) => {
  res.send("TEST WORKING");
});

app.listen(5001, () => {
  console.log("Server running on port 5001");
});