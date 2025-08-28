/*Escreva um programa para criar uma Collection Set do tipo number.
O programa deverá solicitar ao usuario que ele digite 10 valores
inteiros não repetidos e adicione-os individualmente na Collection
Set. Em seguida, mostre todos os elementos da Collection Set.
*/

import readlinesync = require('readline-sync');

let escolha: number;

const numeros: Set<number> = new Set<number>();


for (let i= 0; i < 10; i++){
    escolha = readlinesync.questionInt("Digite uma numero: ");
    numeros.add(escolha);
}

//colocar os elementos da collection Set em ordem

const conversao: Array<number> = new Array<number>();

for (let numero of numeros){
    conversao.push(numero)
}

conversao.sort((a , b) => a - b);
for (let elemento of conversao){
    console.log(elemento);
}