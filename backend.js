const express = require('express');
const { Pool } = require('pg'); 
const app = express();
const port = 3000;

app.use(express.json()); 

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "finansyonetimdb",
  password: "1",
  port: 5432,
});

app.get("/kullanicilar", async (req, res) => {
  try {
    const gelenveri = await pool.query("SELECT * FROM kullanicilar");
    res.json(gelenveri.rows);
  } catch (err) {
    res.status(500).send("Sunucu hatası kanka");
  }
});

app.get("/harcamalar/:kullanici_id", async (req, res) => { 
  try {
    const { kullanici_id } = req.params; 
    const gelenveri = await pool.query(
      "SELECT * FROM harcamalar WHERE kullanici_id = $1", 
      [kullanici_id]
    );
    res.json(gelenveri.rows);
  } catch (err) {
    res.status(500).send("Sunucu hatası kanka");
  }
});

app.post("/harcama-ekle", async (req, res) => {
  try {
    const { kullanici_id, harcamaBalik, harcamaMiktar } = req.body;
    
    const yeniHarcama = await pool.query(
      "INSERT INTO harcamalar (kullanici_id, harcamaBalik, harcamaMiktar) VALUES ($1, $2, $3) RETURNING *", 
      [kullanici_id, harcamaBalik, harcamaMiktar]
    );
    
    res.json(yeniHarcama.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Harcama kaydedilemedi!");
  }
});

app.post("/login", async (req, res) => {
    const { kullanici_adi, sifre } = req.body;
    try {
        const kullanici = await pool.query(
            "SELECT id FROM kullanicilar WHERE kullanici_adi = $1 AND sifre = $2",
            [kullanici_adi, sifre]
        );

        if (kullanici.rows.length > 0) {
            res.json({ success: true, kullanici_id: kullanici.rows[0].id });
        } else {
            res.status(401).json({ success: false, message: "Hatalı giriş" });
        }
    } catch (err) {
        res.status(500).send("Giriş hatası");
    }
});

app.post("/kayit-ol", async (req, res) => {
    const { kullanici_adi, sifre } = req.body;

    try {
        const kullaniciKayit = await pool.query(
            "INSERT INTO kullanicilar (kullanici_adi, sifre) VALUES ($1, $2) RETURNING *",
            [kullanici_adi, sifre]
        );

        res.status(201).json({
            basarili: true,
            mesaj: "Kullanıcı oluşturuldu",
            kullanici: kullaniciKayit.rows[0]
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            basarili: false,
            hata: "Kayit sirasinda sunucu hatasi olustu"
        });
    }
});
app.delete("/harcama-sil/:id", async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query("DELETE FROM harcamalar WHERE id = $1", [id]);
        res.json({ basarili: true, mesaj: "Harcama silindi" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ hata: "Silme islemi sirasinda hata olustu" });
    }
});

app.listen(port, () => {
  console.log(`${port} portunda çalışıyor`);
});