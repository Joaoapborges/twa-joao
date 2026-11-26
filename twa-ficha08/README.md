# Ficha 08 — Uma API REST com Express

## Como executar
1. npm install
2. npm run dev
3. node check.mjs (noutro terminal, com o servidor a correr)

## Funcionalidades
- Criação de um servidor HTTP com Express
- Carregamento de dados a partir de um ficheiro JSON
- Consulta e pesquisa de produtos através de GET
- Criação de produtos através de POST
- Validação de dados no servidor
- Atualização de produtos através de PUT
- Eliminação de produtos através de DELETE
- Organização das rotas através de Router
- Middleware para registo dos pedidos HTTP
- Tratamento de erros com respostas JSON
- Testes automáticos com fetch e assert

## Reflexão
1. O servidor decide o estado HTTP da resposta. O fetch não lança um erro num 404 porque recebeu uma resposta válida do servidor, apesar de o recurso não existir.
2. O express.json() deve estar antes das rotas para interpretar o corpo do pedido. Sem o Content-Type: application/json, o corpo não é interpretado e o req.body fica undefined.
3. Em ambos os casos, os dados são guardados apenas em memória. No M1 ficam no cliente e no M2 ficam no servidor. Com o MongoDB, os dados passarão a ser persistentes.
4. Em Laravel existem igualmente rotas, handlers, respostas JSON e estados HTTP. O Node mantém o processo em execução entre pedidos, enquanto no modelo tradicional do PHP cada pedido tem um ciclo de execução independente.

## Utilização de IA
Foi utilizado o ChatGPT como apoio à aprendizagem,
explicação dos conceitos sem elaboração do código, excepto quando pedido.
O código foi revisto e testado antes da entrega.