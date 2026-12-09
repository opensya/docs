---
index: GLwW5LR4iMMpdpcL
locale: en
title: "How Opensya took shape"
subtitle: "From Tarico and Worcable to the first open source building blocks."
description: "The story of the problems encountered on Tarico and Worcable, the first tools that came out of them and the choice that gave birth to Opensya."
author: "Opensya"
date: "27/11/2027 10:30"
category: "inside"
meta:
  title: "How Opensya took shape — Inside Opensya"
  description: "Discover how the work on Tarico and Worcable led to the creation of Runable, Epizod and Opensya."
---


**The same validation rule had to be able to serve in several applications.** That is the problem Mamadou Dia was trying to solve while developing Tarico’s form generator. A rule already written and tested in one project had to be reusable in another. This idea became the starting point of Opensya.

## From Tarico to Worcable

With Worcable, an open source recruitment software, the question took on another dimension. Mamadou wanted other developers to be able to create extensions, and each team to be able to install the ones it needed to adapt the software to its way of recruiting.

The project had started with Nuxt. File-based routing and data-loading conventions saved him time, but the extension system did not meet Worcable’s needs. By integrating Vue directly into NestJS, he regained the freedom to choose his server, and had to recreate the conventions that were useful to him. From this experiment, **Runable** was born, designed to bring back these conventions with the server of your choice.

**Epizod** was born from a need encountered with forms. When the same rules are written twice, in the browser and on the server, every change has to be carried over on both sides. Epizod lets you define these rules once and reuse them wherever data needs to be validated.

## What we chose to build

While working on Worcable, Mamadou realized that the tools the project needed were a body of work in their own right. Well designed, they could serve Worcable as well as applications that had nothing to do with recruitment.

This is the work we have chosen to pursue with Opensya. We build open source building blocks that a team can adopt separately and integrate into the tools it already uses. We take the time to define what belongs to each building block and what depends on its environment. **When a team changes database or framework, it should be able to keep the rules that make its application work.**

## Where we stand

The first releases of Runable, Epizod, Persistence and Syt are published on npm and GitHub. Runable is being redesigned. The code of Authen, our identity and authentication project, is available on GitHub.

In **Inside Opensya**, we document the choices that guide these projects, the difficulties we encounter and the reasons why we sometimes go back on an initial decision.

## A company born in Senegal

Opensya was born in Senegal. We are proud that tools designed here can serve teams all over the world. Their value is measured in the work they make possible. If a team takes up one of our building blocks to solve a problem we had not anticipated, that is exactly the kind of use we designed it for.

**Read Inside Opensya**
