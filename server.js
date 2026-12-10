import express from "express";
import { lerMensagens, salvarMensagens } from "./store.js";

const app = express();
app.use(express.json());

// Rota para listar mensagens persistidas no arquivo
app.get("/mensagens", async (req, res) => {
  try {
    const mensagens = await lerMensagens();
    res.json(mensagens);
  } catch (erro) {
    res.status(500).json({ erro: "Erro na leitura" });
  }
});

// Rota didática temporária para testar a gravação
app.get("/exemplo-salvar", async (req, res) => {
  try {
    const lista = await lerMensagens();
    lista.push({
      id: Date.now(),
      usuario: "Aluno",
      texto: "Mensagem gravada no disco!"
    });

    await salvarMensagens(lista);
    res.json({ gravado: true, total: lista.length });
  } catch (erro) {
    res.status(500).json({ erro: "Falha ao gravar" });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
