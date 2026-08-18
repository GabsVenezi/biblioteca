// importar apenas as funções que precisamos do "fs"
import { existsSync, mkdirSync, writeFileSync, readFileSync, read } from "fs";

// 1. Definição do Tipo do Dado (model)
type Livro = {
    titulo: string;
    autor: string;
    ano: number;
    lido: boolean;
};

// 2. Lista Inicial de Dados (Mock Data)
const livro: Livro[] = [
    { titulo: "Jogos Vorazes", autor: "Suzanne Collins", ano: 2005, lido: true },
    { titulo: "1984", autor: "George Orwell", ano: 1949, lido: true },
    // Adicione mais livros aqui
];

// 3. Verificação e Criação do Diretório "dados"
const pasta = "./dados";
if (!existsSync(pasta)) { // <-- Verifica a existencia do caminho
    mkdirSync(pasta); // <-- Caso não exista, cria uma pasta com o nome "data"
}

// 4. Salvando os dados convertidos na pasta em JSON
const caminho = `${pasta}/livros.json`
writeFileSync(caminho, JSON.stringify(livro, null, 2)); // <-- Salva o arquivo em JSON
console.log(`Arquivo ${caminho} Dados salvos com sucesso ! 😊`); // <-- Mensagem de sucesso

// 5. lendo os dados de volta e convertendo em objetos
const textoLido = readFileSync(caminho, "utf-8"); // <-- Lendo o arquivo JSON
const livrosrecuperados: Livro[] = JSON.parse(textoLido); // <-- Convertendo o texto em objeto

// 6. Exibição formatada do Conteúdo Formatado
console.log("\n ==== 📚 LIVROS RECUPERADOS 📚 ====")
livrosrecuperados.forEach((livro: Livro, index: number) => {
    const status = livro.lido ? "✅Lido" : "❌Não lido";
    console.log(`${index + 1}. ${livro.titulo} - ${livro.autor} (${livro.ano}) - ${status}`);
});