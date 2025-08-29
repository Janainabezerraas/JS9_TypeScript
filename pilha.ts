import { Stack } from "./Stack";

const pilha = new Stack<string>();

import leia = require('readline-sync');

let opcao: number;

let continuar: boolean = true;


do {
    console.log("************************************************************");
    console.log("");
    console.log("          1 - Adicionar Livro na pilha");
    console.log("          2 - Listar todos os Livros");
    console.log("          3 - Retirar Livro da pilha");
    console.log("          0 - Sair");
    console.log("");
    console.log("************************************************************");
    console.log("Entre com a opção desejada:");
    console.log(" ");
    
    opcao = leia.questionInt("Digite uma opcao: ");

    console.log(" ")
    
    switch(opcao){
        case 1:
            console.log("Pilha: ");
            console.log(" ");
            let nome: string = leia.question("Digite o nome: ");
            console.log(" ");
            pilha.push(nome);
            console.log(" ");
            console.log("livro adcionado!")
            break;

        case 2:
            console.log("Lista de livros na pilha: ");
            console.log(" ");
            pilha.printStack();
            break;

        case 3:
            console.log("Pilha:");
            console.log(" ");
            console.log(pilha.pop());
            console.log(" ");
            console.log("Um livro foi tirado da pilha!");
            break;

        case 0:
            console.log("Programa finalizado!");
            continuar = false;
            break;
        
        default:
            console.log("Digite uma opcao valida!");
        }
}while (continuar)
