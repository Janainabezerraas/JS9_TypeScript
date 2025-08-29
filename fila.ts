import { Queue } from "./queue";

import leia = require("readline-sync");

const fila = new Queue<string>();

let continuar: boolean = true;

let opcao: number;

do{
    console.log("************************************************************");
    console.log(" ");
    console.log("1 - Adicionar Cliente na Fila");
    console.log("2 - Listar todos os Clientes");
    console.log("3 - Retirar Cliente da Fila");
    console.log("0 - Sair");
    console.log(" ");
    console.log("************************************************************");
    console.log("Entre com a opção desejada:");
    console.log(" ");

    opcao = leia.questionInt("Digite uma opcao: ");

    console.log(" ");

    switch(opcao){
        case 1:
            console.log("Fila:");
            console.log(" ");
            let nome: string = leia.question("Digite o nome: ");
            console.log(" ");
            fila.enqueue(nome)
            console.log(" ");
            console.log("Novo cliente adcionado!")
            break;

        case 2:
            console.log("Lista de clientes na Fila: ");
            console.log(" ");
            fila.printQueue();
            break;

        case 3:
            console.log("Fila:");
            console.log(" ");
            console.log(fila.dequeue());
            console.log(" ");
            console.log("O cliente foi chamado!");
            break;

        case 0:
            console.log("Programa finalizado!");
            continuar = false;
            break;
        
        default:
            console.log("Digite uma opcao valida!");

    }
}while(continuar)