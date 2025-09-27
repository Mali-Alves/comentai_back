const express = require("express");
const cors = require("cors");
require("dotenv").config();

const registerRouter = require("./routes/register");
const loginRouter = require("./routes/login");
const commentRouter = require("./routes/Comment");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", registerRouter);
app.use("/api", loginRouter);
app.use("/api", commentRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
