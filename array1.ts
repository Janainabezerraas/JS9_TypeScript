/*
Escreva um programa para ciar uma collection Array de Objetos do tipo string.
O programa  deverá solicitar ao usuário que el edigite 5 cores e deverá
adicioná-las individualmente no Array. Em seguida, mostre na tela todas as
cores adicionadas e todas as cores adicionadas em ordem crescente
*/

import readlinesync = require('readline-sync');

let escolha: string;

const cores: Array<string> = new Array<string>();


for (let i= 0; i < 5; i++){
    escolha = readlinesync.question("Digite uma cor: ");
    cores.push(escolha);
}

for (let cor of cores){
    console.log(cor);
}
console.log("");

cores.sort();

for (let cor of cores){
    console.log(cor);
}