//01

let apartamento = {
    quatos: 2,
    tipo: 'apartamento',
    endereco : "avenida Principal, 456-Centro",
    andar: 7
}
console.log (apartamento);
console.log (`${apartamento.tipo} com ${apartamento.quatos}quartos, localizados no ${apartamento.andar}andar da ${apartamento.endereco}`)

let produtoEmbalado = {
    nome: "Laptop HP",
    categoria: "Eletrônicos",
    peso: 1.5,
    preco: 3500.00
}
console.log()
console.log()

//03

class Imovel {
    constructor(quartos, tipos, endereco){
    this.quartos = quartos;
    this.tipo = tipo;
    this.endereco = endereco
}
exibirInformacoes(){
    return `${this.tipo}com ${this.quartos}quartos, localizado na ${this.endereco}.`;
}
}
let casa = new Imovel(3, 'sobrando', 'Rua lá de casa, n 7070');
console.log(casa);
console.log(`Tipo do imóvel:${casa.tipo}/nQuartos:${casa.quartos}/nEndereço:${casa.endereco}`);

//04

import entrdaDados from "readline-sync";
console.log();
let nome = entrdaDados.question("Informe seu nome: ");
console.log (`Olá ${nome}, Seja Bem-Vindo(a)!`);

//05
