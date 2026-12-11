# Aula 4, parte 1 — Requisitos da NOIR STREET

| Persona | Necessidade | Onde encontra |
| --- | --- | --- |
| Cliente de 17 anos interessada em roupas oversized | Comparar a numeração com uma peça que já usa | Guia de tamanhos e e-book |
| Cliente de 24 anos fazendo o primeiro pedido | Entender preço, pagamento e entrega antes de entrar em contato | Catálogo, pagamento, FAQ e Como pedir |

| Código | Tipo | Critério verificável | Implementação |
| --- | --- | --- | --- |
| RF01 | Funcional | Alcançar catálogo, pagamento, contato e guias pelos links da loja | Home, menus e rodapés |
| RF02 | Funcional | Consultar respostas sobre tamanho, pagamento e entrega | FAQ na página Como pedir, commit [a23f86b](https://github.com/eriksmoura14-ai/streetwear/commit/a23f86b) |
| RF03 | Funcional | Seguir um roteiro da escolha da peça até a revisão do pedido | Página Como pedir |
| RNF01 | Não funcional | Exibir o conteúdo nas larguras 320, 390, 768 e 1366 px sem rolagem horizontal | CSS responsivo |
| RNF02 | Não funcional | Operar o carrinho por teclado, fechar com Escape e retornar o foco ao botão de abertura | Controles e diálogo na home |
| RN01 | Regra de negócio | Exigir um tamanho antes de adicionar a peça e confirmar pagamento e entrega no atendimento | Catálogo e WhatsApp |

## Fixação

1. RF especifica uma ação, como consultar o FAQ. RNF especifica uma qualidade ou restrição verificável, como operar o carrinho por teclado.
2. As personas ajudam a priorizar problemas reais. Quem tem dúvida de tamanho precisa comparar medidas e quem vai pedir pela primeira vez precisa entender o atendimento.
3. Requisitos vagos geram critérios de aceite diferentes. Fixar larguras e interações esperadas torna a revisão objetiva.
4. O código RF02 permite vincular o requisito, a alteração no Git e o teste de aceite sem procurar em todo o histórico.
