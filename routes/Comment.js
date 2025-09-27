const express = require("express");
const router = express.Router();
const supabase = require("../supabase");

router.post("/comment", async (req, res) => {
  const { user_id, product_id, content, rating, sentiment } = req.body;

  const { data, error } = await supabase.from("comments").insert([
    {
      user_id,
      product_id,
      content,
      rating,
      sentiment,
    },
  ]);

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.status(201).json({ message: "Comentário inserido com sucesso", data });
});

router.get("/comments", async (req, res) => {
  const { data, error } = await supabase
    .from("comments")
    .select(
      `
      id,
      content,
      rating,
      sentiment,
      created_at,
      users ( usuario ),
      products ( name )
    `
    )
    .order("created_at", { ascending: false });

  if (error) return res.status(400).json({ error: error.message });
  if (!data)
    return res.status(404).json({ error: "Nenhum comentário encontrado." });

  res.json(data);
});

module.exports = router;
