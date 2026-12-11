# Aulas 1 e 2 — Fundamentos web e publicação

## Aula 1 — Atividade 1: uma manchete transformada

A simulação usa a manchete da vitrine. Na aba Elements, a alteração é feita apenas no DOM e no estilo do H1. O código no Git e a página publicada continuam com a manchete original. Ao recarregar, o navegador baixa a versão original de novo.

- H1 original: **Streetwear feminino.**
- Texto da simulação: **Calça cargo conquista o bairro.**
- Estilo experimental: cor vinho e fonte de 36 px.

A demonstração ao professor é uma etapa presencial.

## Aula 1 — Atividade 2: caminhos quebrados

No exercício do professor, os quatro erros de caminho da página inicial são `imagens/logo.png`, `paginas/evento.html`, `imagem/sobre.html` e `imagens/evento.png`. Os destinos existentes são `imagens/logo_site.png`, `paginas/eventos.html`, `paginas/sobre.html` e `imagens/eventos.png`. A página de contato também usa `mapa.jpg` onde o arquivo fornecido é `mapa.png`.

Na NOIR STREET, usamos a mesma regra. A home aponta para `pages/guia-de-tamanhos.html`, e a página interna volta com `../`. Recursos fora da pasta da página também usam `../`, como o PDF em `../aula-05/`.

O PDF de revisão de PHP traz exercícios de linguagem para estudo. A loja funciona como site estático no GitHub Pages. HTML estrutura as páginas, CSS monta a apresentação e JavaScript processa as interações no navegador. A hospedagem da loja serve os arquivos sem executar PHP.

## Aula 2 — Parte 1: tipos de sites e Git

A NOIR STREET combina um catálogo e uma campanha de conversão. É estática na hospedagem e interativa no navegador. O Git registra as versões, o GitHub recebe os commits da `main` e o GitHub Pages entrega a versão publicada.

A prática de versionamento foi aplicada ao repositório da loja. O enunciado também pede um repositório de treino individual chamado `meu-primeiro-repo` e uma edição pelo site do GitHub. Essas etapas ficam registradas como uma prática individual separada.

## Aula 2 — Parte 2: público, conteúdo e jornada

- **Público:** pessoas interessadas em streetwear feminino e que querem conferir o caimento antes de pedir.
- **Descoberta:** a vitrine apresenta a marca e direciona à coleção.
- **Aprofundamento:** o catálogo e os três guias explicam escolha de peças, medidas, estilo e processo de compra.
- **Ação:** a pessoa pode baixar o e-book, montar um carrinho ou preparar uma dúvida para o WhatsApp.
- **Estrutura:** `index.html`, folhas CSS, imagens em `img/`, conteúdo em `pages/`, campanha em `aula-05/` e documentação em `docs/`.
