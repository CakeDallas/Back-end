import rl from "readline-sync"

let dia = rl.questionInt("informe o valor entre 1 e 7: ")
switch (dia) {
    case 1:
        console.log("Domingo")
        break;
    case 2:
        console.log("segunda")
        break;
    case 3:
        console.log("terça")
        break;
    case 4:
        console.log("quarta")
        break;
    case 5:
        console.log("Quinta")
        break;
    case 6:
        console.log("Sexta")
        break;
    case 7:
        console.log("sabado")
            break;
    default:
        console.log ("Valor errado fdp")
        break;
    
}

//3
let x = rl.questionFloat 
let y = rl.questionFloat 
let op = rl.questionInt

switch (op){
    case 1:
        console.log(`${x} + ${y} = ${x + y}`);
        break;

    case 2:
        console.log(`${x} + ${y} = ${x - y}`);
        break;

    case 3:
        console.log(`${x} + ${y} = ${x * y}`);
        break;

    case 4:
        console.log(`${x} + ${y} = ${x / y}`);
        break;
    default:
        console.log("usario burro pqp")
}

//04

let salario = rl.questionFloat("informe o salario: ")
let cat = rl.question ("informe a categoria: ")
let bonus = 0;

switch (cat){
    case 'A':
        bonus = salario * 0.06
        console.log()
    }