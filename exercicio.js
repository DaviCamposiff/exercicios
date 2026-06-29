const prompt = require('prompt-sync')();

let nome = prompt("Digite seu nome: ");
let letra = prompt("Digite uma letra: ");

const paraMaiusculo = (txt) => txt.toUpperCase();
const paraMinusculo = (txt) => txt.toLowerCase();

let posicao = nome.indexOf(letra);
let qtdCaracteres = nome.length;

console.log(
  "O nome digitado foi: Aluno: " + nome + "!\n" +
  "A letra pesquisada foi: " + letra + "\n" +
  "A posição da letra pesquisada foi: " + posicao + "\n" +
  "O nome possui " + qtdCaracteres + " caracteres\n" +
  "Todo o texto em maiúsculo: " + paraMaiusculo(nome) + "\n" +
  "Todo o texto em minúsculo: " + paraMinusculo(nome)
);
