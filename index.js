const express = require("express");
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const schema = buildSchema(`

    scalar Datetime

    enum Status{
        TODO
        DOING
        DONE
    }
    
    type Aluno{
        id: ID!
        nome: String!
        email: String! @unique
    }

    type Projeto{
        id: ID!
        titulo: String!
        descricao: String!
        alunos: [Aluno!]!
        criadoEm: Datetime!
    }
    
    type Tarefa{
        id: ID!
        projetoId: Projeto!
        titulo: String!
        descricao: String!
        prazo: Date!
        status: Status!

    }
    
    type Entrega{
        id: ID!
        tarefaId: Tarefa!
        alunoId: Aluno!
        url: String!
        nota: Float
        entregueEm: Datetime
    }

    type Query{
      alunos: [Aluno]
      projeto: [Projeto]
      tarefa: [Tarefa]
      Entrega: [Entrega]


    }
  `)

  const alunosData = [
    {
      "id": "1",
      "nome": "Ana Souza",
      "email": "ana.souza@example.com"
    },
    {
      "id": "2",
      "nome": "Bruno Lima",
      "email": "bruno.lima@example.com"
    },
    {
      "id": "3",
      "nome": "Carla Dias",
      "email": "carla.dias@example.com"
    }
  ]

  const root = {
    alunos: () =>
  }