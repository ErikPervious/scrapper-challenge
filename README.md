# Desafio Técnico – Web Scraping com Python/Javascript

Você deverá desenvolver um script em Python/Javascript para coletar dados do site abaixo:

https://books.toscrape.com

## Objetivo

Criar um programa que extraia informações específicas de livros, aplicando filtros e ordenação.

## Requisitos da coleta

Você deve:

- Acessar a categoria **Romance**
- Filtrar apenas livros com preço entre **£20 e £80**
- Limitar o resultado a **no máximo 30 livros**
- Ordenar os resultados por **preço (do mais caro para o mais barato)**

## Dados que devem ser retornados

Para cada livro, coletar:
- Nome do livro  
- Preço  
- Quantidade disponível em estoque  

## Requisitos técnicos

- O script deve lidar corretamente com navegação/paginação dentro da categoria (se necessário)  
- Os dados devem ser salvos em um arquivo (JSON)  
- O código deve ser simples de executar  
- Organize minimamente o código (ex: funções, separação de responsabilidades)

## Diferenciais (não obrigatórios)

- Não utilizar código gerado por IA
- Tratamento de erros (ex: falha na requisição)  
- Código reutilizável  
- Conversão/limpeza dos dados (ex: transformar preço em número)  
- Logs simples durante a execução  

## Entrega

- Código-fonte do script  
- Arquivo gerado com os dados coletados (JSON)  
- Breve explicação de como executar  