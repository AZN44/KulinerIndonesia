require("dotenv").config();

const express = require("express");
const app = express();

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

app.get("/api/data", async (req, res) => {
    res.json({ message: "Backend berjalan!" });
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server berjalan!");
});