# Aula 05 | Administração de Websites

**Erik Emanuel Santos de Moura** · Técnico em Desenvolvimento de Sistemas  
**Projeto** — NOIR STREET, vitrine de streetwear feminino

## Parte 1 — Conteúdo multimídia e peças web

### Etapa 1 — Diretriz visual

| Elemento | Padrão adotado |
| --- | --- |
| Página divulgada | Guia de Tamanhos da NOIR STREET |
| Paleta | Preto #090909 na base, branco quente #F5F1EF nos textos e vinho #751321 nos botões |
| Tipografia | Georgia nos títulos e Outfit no texto corrido e nos botões |
| Imagens e consistência | O banner usa a arte do e-book em preto e vermelho. A landing page e o PDF usam as fotos editoriais da loja, mantendo os tons escuros, o texto claro e os destaques em vermelho e vinho. |

### Etapa 2 — Banner e esboço da landing page

[Banner da campanha](https://eriksmoura14-ai.github.io/streetwear/aula-05/) · [Landing page](https://eriksmoura14-ai.github.io/streetwear/aula-05/landing.html)

O banner traz o título **E-book NOIR STREET**, a frase **Seu estilo. Sua atitude. Sua identidade.** e a chamada **Explore o e-book**. A arte inteira leva à seção de download da landing page.

| Bloco | Conteúdo planejado e aplicado |
| --- | --- |
| Cabeçalho e menu enxuto | Marca NOIR STREET com link para a loja e um único item no menu, **O que o guia cobre**. |
| Hero | **Escolha o tamanho do seu look**. O subtítulo orienta a usar uma peça que já veste bem como referência. A foto da campanha acompanha o botão **Abrir guia de tamanhos**. |
| Benefícios e multimídia | Escala PP a GG para blusas e calças, numeração dos tênis e tamanho das bandanas, e orientação para comparar o caimento. A foto comentada de uma calça cargo ilustra a comparação. |
| Chamada final | **Como escolher seu tamanho no streetwear**. O botão baixa o e-book em PDF. |

### Etapa 3 — E-book curto

**Título** — Como escolher seu tamanho no streetwear  
**Público-alvo** — Pessoas que vão comprar roupas ou tênis da NOIR STREET pela internet.  
**Objetivo** — Ajudar o leitor a comparar medidas e confirmar o tamanho antes de pedir.  
**Formato** — Cinco páginas com a identidade da campanha.

[Baixar e-book (PDF)](https://eriksmoura14-ai.github.io/streetwear/aula-05/como-escolher-seu-tamanho-no-streetwear.pdf)

| Página | Conteúdo | Recurso visual |
| --- | --- | --- |
| 1 | Capa e apresentação | Foto editorial da NOIR STREET |
| 2 | 1. Compare com uma peça que você já usa | Diagrama indicando os pontos de medição numa calça cargo |
| 3 | 2. Entenda o caimento oversized | Fotos ilustrativas com legendas sobre corte e folga |
| 4 | 3. Confira os tamanhos do catálogo | Quadro com PP–GG para roupas, 36–42 para tênis e tamanho único para bandanas |
| 5 | 4. Revise antes de pedir | Checklist para anotar tamanho, unidade da medida e dúvidas a confirmar |

### Etapa 4 — Respostas individuais

1. Hierarquia visual é a ordem em que os elementos chamam a atenção. Usei um título grande em vermelho e branco, uma frase curta e uma chamada com contorno vermelho. Assim, o visitante vê primeiro a mensagem, entende o assunto e encontra onde clicar.
2. Os tons escuros e os destaques em vermelho e vinho ajudam a ligar o banner à landing page e a reconhecer a marca.
3. Uma página comum do portal tem um menu com vários caminhos. A landing page recebe quem clicou no banner e guia o visitante para uma ação principal. Aqui, a ação é baixar o e-book.
4. Textos curtos deixam a leitura mais rápida. Um diagrama mostra onde colocar a fita métrica, um quadro facilita consultar a numeração e um checklist ajuda a lembrar o que conferir antes do pedido.

## Parte 2 — WordPress.com

### Etapas 1 a 3 — Site, painel e conteúdo

O [arquivo de importação](noir-street-wordpress.xml) reúne uma página em blocos, uma página para listar as dicas, um post curto com referência à imagem destacada e duas fotos já usadas na NOIR STREET. O endereço gratuito, o tema, o menu e a revisão no painel dependem do acesso a uma conta WordPress.com.

| Área do painel | Função | Conteúdo para conferir |
| --- | --- | --- |
| Páginas | Organiza conteúdo fixo | **Escolha o tamanho do seu look**, com título, texto, fotos e botões |
| Posts | Organiza artigos e dicas por data | **Como escolher o tamanho de uma calça cargo** |
| Mídia | Reúne as imagens e os demais arquivos | Editorial da camiseta vermelha e foto da calça cargo |
| Aparência | Define tema, estilos e navegação | Cabeçalho e menu com **Início** e **Dicas de caimento** |

Para aplicar no site gratuito:

1. No WordPress.com, selecionar um endereço `.wordpress.com` disponível e a opção gratuita. No painel, definir o título **NOIR STREET** e a descrição **Streetwear feminino, dicas de caimento e guia de tamanhos**.
2. Em **Ferramentas → Importar → WordPress**, importar o XML, atribuir o conteúdo ao usuário do site e baixar os anexos, se a opção aparecer. Na biblioteca de mídia, confirmar as duas fotos. No editor do post, conferir se a foto da cargo ficou como imagem destacada e defini-la manualmente caso necessário.
3. Em **Aparência → Temas**, ativar um tema gratuito de blocos. No editor, aplicar a base preta, o texto claro e os botões vinho. Usar Georgia e Outfit quando estiverem disponíveis no tema ou fontes próximas de cada família.
4. Em **Configurações → Leitura**, usar a página **Escolha o tamanho do seu look** como início estático e selecionar **Dicas de caimento** como página de posts. Em **Aparência → Editor → Navegação**, colocar as duas páginas no menu.
5. Publicar o site e abrir o endereço em aba anônima. Conferir no desktop e no celular se o menu abre as duas páginas, se a imagem destacada aparece no post e se o botão leva ao guia da loja.

[Suporte sobre importação](https://wordpress.com/pt-br/support/importar/importar-conteudo-de-site/) · [Suporte sobre o Editor do Site](https://wordpress.com/support/site-editor/)

### Etapa 4 — Respostas individuais

1. Um CMS é um sistema para criar, editar e publicar conteúdos por um painel. No WordPress, posso alterar um texto ou uma imagem pelo editor de blocos. Num site feito em HTML e CSS, preciso editar os arquivos e enviar a versão atualizada.
2. Uma Página serve para conteúdo fixo, como **Escolha o tamanho do seu look**. Um Post é uma publicação datada, como o artigo **Como escolher o tamanho de uma calça cargo**, que aparece na lista de dicas.
3. O tema define o visual geral, incluindo o cabeçalho e os modelos de página. O Editor de Blocos monta conteúdo com títulos, parágrafos, imagens e botões. Para manter a identidade, eu repetiria as cores da campanha, a hierarquia dos títulos e o estilo das fotos.
4. Uma vantagem do plano gratuito é criar e hospedar o site pelo navegador. Uma limitação é que o endereço gratuito termina em `.wordpress.com`.
