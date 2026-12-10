// --- EXERCÍCIO 1.1: Serializando Objetos
const historicoMensagens = [
  { id: 1, usuario: "Ana", texto: "Olá, pessoal!" },
  { id: 2, usuario: "Carlos", texto: "Tudo pronto para a aula de Node.js." }
];

const conteudoSalvar = JSON.stringify(historicoMensagens, null, 2);

console.log(conteudoSalvar);
console.log("Tipo da variável:", typeof conteudoSalvar); // Deve exibir: string

console.log("--------------------------------------------------");

// --- EXERCÍCIO 1.2: Desserialização e Tratamento de JSON Quebrado ---
const jsonValido = '[{"id": 10, "usuario": "Lucas", "texto": "Teste"}]';
const dadosValidos = JSON.parse(jsonValido);
console.log("Texto da mensagem válida:", dadosValidos[0].texto);

const jsonQuebrado = '[{ id: 10, quebrado: sim';

try {
  JSON.parse(jsonQuebrado);
} catch (erro) {
  console.error("Alerta: JSON corrompido! Detalhes:", erro.message);
}
