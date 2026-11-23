# Ficha 06 — Rotas e Paginação

## Como executar
1. npm install
2. npm run dev

## Funcionalidades
- Navegação entre páginas com Vue Router
- Rotas para catálogo, detalhes e criação de produtos
- Estado partilhado através do store.js
- Pesquisa, filtragem e ordenação de produtos
- Componentes ItemList, ItemDetail e ItemForm
- Criação de produtos com formulário e validação
- Carregamento de dados e tratamento de erros
- Navegação através de router.push()
- Página 404 para rotas inexistentes

## Reflexão
1. Com um ref, a página não ficaria guardada no URL. O reload e os botões de voltar e avançar não manteriam a paginação.
2. O produto continua na lista porque o store mantém os dados durante a navegação. Desaparece no reload porque está apenas em memória. 
3. O onMounted executa quando o componente é montado. O watch é necessário quando mudam parâmetros da mesma rota e o componente é reutilizado.
4. Para o nosso projeto escolheria SPA, porque é uma aplicação interativa. Para o site público do ISLA escolheria SSG, pela rapidez de carregamento e melhor SEO.

## Utilização de IA
Foi utilizado o ChatGPT como apoio à aprendizagem,
explicação dos conceitos sem elaboração do código, excepto quando pedido.
O código foi revisto e testado antes da entrega.