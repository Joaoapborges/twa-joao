
# Ficha 05 — Componentes e Formulários

## Como executar
1. npm install
2. npm run dev

## Funcionalidades
- Componentes ItemList, ItemDetail e ItemForm
- Comunicação através de props e emits
- Formulário com validação
- Carregamento de dados com useLoad
- Limpeza de seleção com watch

## Reflexão
1. O ItemList utiliza emit porque o estado pertence ao pai.
   Isto mantém uma comunicação organizada entre componentes.
2. computed calcula valores derivados; watch executa efeitos
   quando os dados mudam.
3. useLoad evita repetir os estados de carregamento, erro e dados.
   Sem onMounted no composable, cada componente teria de o chamar.
4. HTML e computed melhoram a validação no cliente.
   A validação na API é a que protege efetivamente os dados.

## Utilização de IA
Foi utilizado o ChatGPT como apoio à aprendizagem,
explicação dos conceitos sem elaboração do código, excepto quando pedido.
O código foi revisto e testado antes da entrega.
