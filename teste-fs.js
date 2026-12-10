import { mkdir, writeFile, readFile } from "node:fs/promises";

// --- EXERCÍCIO 2.1: Criando a pasta data e salvando dados ---
async function salvarHistorico() {
  const lista = [
    { id: 1, usuario: "Mariana", texto: "Salvando no disco rígido!" },
    { id: 2, usuario: "João", texto: "Persistência funcionando." }
  ];

  await mkdir(new URL("./data/", import.meta.url), { recursive: true });

  const caminhoArquivo = new URL("./data/mensagens-teste.json", import.meta.url);
  await writeFile(caminhoArquivo, JSON.stringify(lista, null, 2), "utf8");
  
  console.log("Arquivo mensagens-teste.json salvo com sucesso!");
}

// --- EXERCÍCIO 2.2: Leitura resiliente e tratamento de ENOENT ---
async function lerDadosSeguros(nomeArquivo) {
  try {
    const conteudo = await readFile(nomeArquivo, "utf8");
    return JSON.parse(conteudo);
  } catch (erro) {
    if (erro.code === "ENOENT") {
      return []; // Retorna lista vazia se o arquivo não existir
    }
    throw erro; // Repassa outros erros (ex: JSON inválido)
  }
}

// Executando os testes
await salvarHistorico();

const dados = await lerDadosSeguros(new URL("./data/arquivo-fantasma.json", import.meta.url));
console.log("Resultado com arquivo ausente:", dados); // Deve exibir: []
