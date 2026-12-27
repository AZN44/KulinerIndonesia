require("dotenv").config();

const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");
const express = require("express");
const app = express();

app.use(cors())


const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_API_KEY
);

const PORT = process.env.PORT || 3000;


app.get("/api/kuliner", async (req, res) => {
    try {
        const nama = req.query.nama || "";
        const provinsi = req.query.provinsi || "";

        const limit = Math.min(
            Math.max(Number(req.query.limit) || 30, 1),
            100
        );

        const offset = Math.max(
            Number(req.query.offset) || 0,
            0
        );

        let query = supabase
            .from("kuliner")
            .select("*")
            .order("id", { ascending: true })
            .range(offset, offset + limit - 1);

        if (nama) {
            query = query.ilike("nama", `%${nama}%`);
        }

        if (provinsi) {
            query = query.eq("provinsi", provinsi);
        }

        const { data, error } = await query;

        if (error) throw error;

        res.json(data);

    } catch (error) {
        console.error("Error mengambil kuliner:", error);

        res.status(500).json({
            message: "Gagal mengambil data kuliner"
        });
    }
});

app.get("/api/kuliner/favorit", async (req, res) => {
    const { ids } = req.query;

    if (!ids) {
        return res.json([]);
    }

    const idlist = ids.split(",").map(Number);

    const { data, error } = await supabase.from("kuliner").select("*").in("id", idlist);


    if (error) {
        return res.status(500).json({
            error: error.message
        });
    }


    res.json(data);
});


app.get("/api/kuliner/:id", async (req, res) => {
    const { id } = req.params;

    const { nama, provinsi } = req.query;

    const { data, error } = await supabase.from("kuliner").select("*").eq("id", id).maybeSingle();


    if (error) {
        return res.status(500).json({
            error: error.message
        });
    }

    if (!data) {
        return res.status(404).json({
            error: "Kuliner tidak ditemukan"
        });
    }

    res.json(data);
});


module.exports = app;


if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

