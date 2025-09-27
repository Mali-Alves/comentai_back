// routes/register.js
const express = require("express");
const router = express.Router();
const supabase = require("../supabase");

router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) return res.status(400).json({ error: error.message });

  res
    .status(201)
    .json({
      message: "Usuário registrado. Verifique seu email para confirmar.",
    });
});

module.exports = router;
