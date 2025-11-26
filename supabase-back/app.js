import express from "express";
import morgan from "morgan";
import cors from "cors";
import bodyParser from "body-parser";
import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

// 🔥 URL REAL DO SEU PROJETO
const SUPABASE_URL = "https://hanqmrfqaffglgwtlwpg.supabase.co";

// 🔥 SUA CHAVE SECRET REAL
const SUPABASE_KEY = "sb_secret_XVUJVy7iCE2ZoVNmDxntuQ_2MAkx-dx";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const app = express();
app.use(morgan("combined"));
app.use(cors());
app.use(bodyParser.json());

// 🔥 ROTA PARA LISTAR PRODUTOS
app.get("/products", async (req, res) => {
  const { data, error } = await supabase.from("products").select("*");

  if (error) {
    return res.status(500).json({ error });
  }

  return res.json(data);
});

// 🚀 INICIAR SERVIDOR
app.listen(3000, () => {
  console.log("Backend rodando na porta 3000 🚀");
});
