// Lista fixa de restaurantes
const restaurantes = [
    { id: 1, nome: "Sabor Caseiro",
    cidade: "Vilhena",
    tipoCulinaria: "Brasileira" },

    { id: 2,
    nome: "Pizza Boa", 
    cidade: "Vilhena", 
    tipoCulinaria: "Italiana" },

    { id: 3,
    nome: "Sushi Top", 
    cidade: "Porto Velho", 
    tipoCulinaria: "Japonesa" },

    { id: 4, 
    nome: "Burger Mania", 
    cidade: "Vilhena", 
    tipoCulinaria: "Lanches" }
];

export default restaurantes;

===========================================================================================
import restaurantes from "./dados/dados";

export const buscarPorId(id) {
    return restaurantes.find(r => r.id === id);
}

function buscarPorCidade(cidade) {
    return restaurantes.filter(r => r.cidade.toLowerCase() === cidade.toLowerCase());
}


function buscarPorTipo(tipo) {
    return restaurantes.filter(r => r.tipoCulinaria.toLowerCase() === tipo.toLowerCase());
}

===================================================================================================
const express = require("express");
const app = express();
const restaurantes = require("./dados/dados");
const { buscarPorId, buscarPorCidade, buscarPorTipo } = require("./funcoes/buscas");

const PORT = 3000;

app.get("/restaurantes", (req, res) => {
    res.json(restaurantes);
});

app.get("/restaurantes/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ erro: "ID inválido. Use um número." });
    }

    const restaurante = buscarPorId(id);

    if (!restaurante) {
        return res.status(404).json({ erro: "Restaurante não encontrado." });
    }

    res.json(restaurante);
});

app.get("/restaurantes", (req, res) => {
    const cidade = req.query.cidade;

    if (cidade) {
        const resultado = buscarPorCidade(cidade);
        return res.json(resultado);
    }


    res.json(restaurantes);
});

app.get("/restaurantes/tipo/:tipo", (req, res) => {
    const tipo = req.params.tipo;
    const resultado = buscarPorTipo(tipo);

    if (resultado.length === 0) {
        return res.status(404).json({ erro: "Nenhum restaurante encontrado para esse tipo." });
    }

    res.json(resultado);
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});



//prova2



const filmes = [
    { id: 1, titulo: "Vingadores", anoLancamento: 2012, genero: "Ação" },
    { id: 2, titulo: "Interestelar", anoLancamento: 2014, genero: "Ficção" },
    { id: 3, titulo: "O Rei Leão", anoLancamento: 1994, genero: "Animação" },
    { id: 4, titulo: "Avatar", anoLancamento: 2009, genero: "Ficção" },
    { id: 5, titulo: "Homem-Aranha", anoLancamento: 2002, genero: "Ação" }
  ];
  
  module.exports = filmes;
===========================================================================
const filmes = require("./dados/dados");

function buscarPorId(id) {
  return filmes.find(f => f.id === id);
}


function buscarPorGenero(genero) {
  return filmes.filter(f => f.genero.toLowerCase() === genero.toLowerCase());
}

function buscarPorAno(ano) {
  return filmes.filter(f => f.anoLancamento > ano);
}

module.exports = { buscarPorId, buscarPorGenero, buscarPorAno };

=====================================================================
const express = require("express");
const app = express();
const filmes = require("./dados/dados");
const { buscarPorId, buscarPorGenero, buscarPorAno } = require("./servico/buscas");

const PORT = 3000;

app.get("/filmes", (req, res) => {

  if (req.query.genero) {
    const genero = req.query.genero;
    const resultado = buscarPorGenero(genero);
    return res.json(resultado);
  }
  res.json(filmes);
});


app.get("/filmes/:id", (req, res) => {
  const id = parseInt(req.params.id);


  if (isNaN(id)) {
    return res.status(400).json({ erro: "ID inválido. Use um número." });
  }

  const filme = buscarPorId(id);

  if (!filme) {
    return res.status(404).json({ erro: "Filme não encontrado." });
  }

  res.json(filme);
});

app.get("/filmes/ano/:ano", (req, res) => {
  const ano = parseInt(req.params.ano);

  if (isNaN(ano)) {
    return res.status(400).json({ erro: "Ano inválido. Use um número." });
  }

  const resultado = buscarPorAno(ano);

  if (resultado.length === 0) {
    return res.status(404).json({ erro: "Nenhum filme encontrado após esse ano." });
  }

  res.json(resultado);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

//