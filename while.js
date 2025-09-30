import rl from "readline-sync"

let numAlunos = rl.questionInt("Informe o num de alunos: ")
let somaMedias = 0; 
let contadorAluno = 1;
while (contadorAluno <= numAlunos){
    console.log(`Aluno ${contadorAluno}:`)

    let somaNotas = 0
    let cotadorBimestre = 1;

    while (cotadorBimestre <= 4){
        let nota = rl.questionInt (`informe a nota do ${cotadorBimestre} bimestre para o aluno ${contadorAluno} `)
        somaNotas = somaNotas + nota;
        cotadorBimestre++;

    }
    let mediasAluno = somaNotas/4;
    somaMedias += mediasAluno
    console.log (`Media do Aluno ${contadorAluno}: ${mediasAluno.toFixed(2)}`)
    contadorAluno++;
}
let mediasGeralTurma = somaMedias / numAlunos
console.log (`Media geral da Turma ${mediasGeralTurma.toFixed(2)}`);

// 03
const numAleatorio = Math.floor(Math.random()*100)+1

let tentativa;

do{
    tentativa = rl.questionInt("Tente adivinhar o numero (entre 1 e 100): ")
    if (tentativa === numAleatorio) {
        console.log("Parabéns! Você adivinhou o número correto.")
    } else if(tentativa < numAleatorio) {
        console.log("Tente Novamente!");
    }else{
    console.log("Tente um número menor!");
    }        
    
} while (tentativa !== numAleatorio);

//4
for (let i  = 1; i <= 10; i++) {
let nome = rl.question (`Informe o seu nome ${i} pessoa`)
let salario = rl.questionFloat (`Informe seu salário${nome}:`);

let ir = 0;
if (salario <= 2100){
    ir = 0
    }else if (salario <= 2100){
        ir = salario * 0.075;
    }else if (salario <= 3750){
        ir = salario * 0.15
    }else if (salario <= 4660){
        ir = salario * 0.225
    }else{
        ir = salario * 0.275
    }
console.log (`\n---Imposto de Renda Devido---`);
console.log (`nome: ${nome} \nImposto de Renda: R$ ${ir.toFixed(2)}\n`)

}

//5
const pessoa = {
    nome: "Carlos Eduardo Dos Santos",
    dtNasc: "22/05/1999",
    cpf: 12345678910,
    sexo: "M"

}
console.log(pessoa)
console.log("nome: " + pessoa.nome);
for (const key in pessoa) {
    console.log(`${key}: ${pessoa[key]}`)
}

const cores =  ["Branco", "Azul", "Amarelo", "Verde" ];
for (const elementos of cores) {
    console.log (elementos)
}