---
index: GLwW5LR4iMMpdpcL
locale: pt
title: "Como a Opensya tomou forma"
subtitle: "Do Tarico e do Worcable aos primeiros blocos open source."
description: "A história dos problemas encontrados no Tarico e no Worcable, das primeiras ferramentas que nasceram deles e da escolha que deu origem à Opensya."
author: "Opensya"
date: "27/11/2027 10:30"
category: "inside"
meta:
  title: "Como a Opensya tomou forma — Inside Opensya"
  description: "Descubra como o trabalho no Tarico e no Worcable levou à criação do Runable, do Epizod e da Opensya."
---


**Uma mesma regra de validação precisava poder servir em várias aplicações.** Esse é o problema que Mamadou Dia procurava resolver ao desenvolver o gerador de formulários do Tarico. Uma regra já escrita e testada em um projeto precisava poder ser reaproveitada em outro. Essa ideia se tornou o ponto de partida da Opensya.

## Do Tarico ao Worcable

Com o Worcable, um software de recrutamento open source, a pergunta ganhou outra dimensão. Mamadou queria que outros desenvolvedores pudessem criar extensões e que cada equipe pudesse instalar as de que precisava para adaptar o software ao seu jeito de recrutar.

O projeto havia começado com o Nuxt. O roteamento por arquivos e as convenções de carregamento de dados faziam-no ganhar tempo, mas o sistema de extensões não atendia às necessidades do Worcable. Ao integrar o Vue diretamente ao NestJS, ele recuperava a liberdade de escolher seu servidor e precisava recriar as convenções que lhe eram úteis. Desse teste nasceu o **Runable**, pensado para recuperar essas convenções com o servidor de sua escolha.

O **Epizod** nasceu de uma necessidade encontrada com os formulários. Quando as mesmas regras são escritas duas vezes, no navegador e no servidor, cada mudança precisa ser replicada dos dois lados. O Epizod permite definir essas regras uma só vez e reutilizá-las onde quer que os dados precisem ser validados.

## O que escolhemos construir

Ao trabalhar no Worcable, Mamadou entendeu que as ferramentas de que o projeto precisava constituíam, por si só, um trabalho à parte. Bem projetadas, elas poderiam servir ao Worcable e a aplicações que nada tinham a ver com recrutamento.

É esse o trabalho que escolhemos continuar com a Opensya. Construímos blocos open source que uma equipe pode adotar separadamente e integrar às ferramentas que já usa. Dedicamos tempo a definir o que cabe a cada bloco e o que depende do seu ambiente. **Quando uma equipe troca de banco de dados ou de framework, ela deve poder manter as regras que fazem sua aplicação funcionar.**

## Onde estamos

As primeiras versões do Runable, do Epizod, do Persistence e do Syt estão publicadas no npm e no GitHub. O Runable está sendo reformulado. O código do Authen, nosso projeto de identidade e autenticação, está disponível no GitHub.

Documentamos no **Inside Opensya** as escolhas que orientam esses projetos, as dificuldades encontradas e as razões pelas quais às vezes voltamos atrás em uma primeira decisão.

## Uma empresa nascida no Senegal

A Opensya nasceu no Senegal. Temos orgulho de que ferramentas concebidas aqui possam servir a equipes do mundo inteiro. O valor delas se mede pelo trabalho que permitem realizar. Se uma equipe adota um de nossos blocos para resolver um problema que não havíamos previsto, esse é exatamente o tipo de uso para o qual o concebemos.

**Ler o Inside Opensya**