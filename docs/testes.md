# Evidências dos testes — 11/12/2026

A versão web validada corresponde ao commit [26f8d12](https://github.com/eriksmoura14-ai/streetwear/commit/26f8d12cec896ccd7be6ff1164eed279487e7ac6). O [deploy do GitHub Pages](https://github.com/eriksmoura14-ai/streetwear/actions/runs/48838915802) terminou com sucesso. Os 30 arquivos públicos verificados responderam HTTP 200 e tinham os mesmos bytes dos arquivos no Git.

O Playwright executou a suíte em Chromium 151 na cópia local e repetiu a suíte com os arquivos baixados da publicação. Chromium direto apresentou erro de transporte neste ambiente. Para verificar a versão publicada, os arquivos foram obtidos por HTTPS e comparados byte a byte antes da execução em navegador.

| Página | 320 px | 390 px | 768 px | 1366 px | Imagens carregadas | Links únicos no HTML renderizado | Título / descrição |
| --- | --- | --- | --- | --- | --- | --- | --- |
| / | OK | OK | OK | OK | 12 | 15 | 58 / 158 |
| pages/sobre.html | OK | OK | OK | OK | 3 | 9 | 53 / 149 |
| pages/guia-de-tamanhos.html | OK | OK | OK | OK | 1 | 13 | 53 / 149 |
| pages/looks-streetwear.html | OK | OK | OK | OK | 1 | 13 | 53 / 153 |
| pages/como-pedir.html | OK | OK | OK | OK | 2 | 10 | 56 / 149 |
| pages/guias.html | OK | OK | OK | OK | 0 | 21 | 56 / 153 |
| aula-05/index.html | OK | OK | OK | OK | 1 | 2 | 57 / 151 |
| aula-05/landing.html | OK | OK | OK | OK | 2 | 4 | 54 / 156 |


- **Navegação e mídia.** 32 aberturas de página, sem rolagem horizontal, imagem indisponível, alt vazio ou erro no console nessas aberturas. URLs internas e âncoras verificadas em 1366 px. Os dois links externos de autoria e o destino padrão do WhatsApp responderam HTTP 200. O endereço de e-mail foi conferido no HTML, sem envio.
- **Carrinho e catálogo.** Cinco filtros operáveis. Tamanho obrigatório. Duas unidades do mesmo item agrupadas. Subtotal e tamanho incluídos no destino de checkout. Remoção zerou o carrinho. Escape fechou o diálogo e devolveu o foco. Tab manteve a navegação no carrinho.
- **Formulário.** Campos vazios e e-mail malformado bloqueados. Mensagem só de espaços recusada. O formulário válido produziu a URL esperada, com conteúdo fictício. O teste interceptou as requisições de formulário e checkout antes do destino, sem enviar mensagens.
- **E-book e conteúdo.** Downloads no guia e na landing entregaram um PDF. O filtro Cargo exibiu dois guias e o retorno a Todos mostrou três. O destino UTM da campanha abriu o guia com o botão de download.
- **Acessibilidade e SEO.** Axe, regras WCAG 2 A/AA e 2.1 AA, sem violações nas 16 varreduras de página a 320 e 1366 px. Um H1 e metadados próprios por página. Sitemap com oito URLs. A verificação automatizada e o teste de teclado cobrem o recorte descrito.
- **Aula 01.** Edição de H1 via DOM/CSS e restauração após recarregar. A cópia corrigida do exercício exibiu as cinco páginas com os recursos e links locais respondendo.

## Comprovação dos arquivos públicos

| Arquivo | HTTP | SHA-256 |
| --- | --- | --- |
| aula-05/banner-ebook-noir-street.webp | 200 | 2f985b5d51cb9a5186f3d6a5f66d524efd86c4f9349f1595039c8264ab8f8587 |
| aula-05/campanha.css | 200 | 9a26df3dba9a79032f5dc664b57771a95e621447d29563be3f9815c94e8b8e88 |
| aula-05/como-escolher-seu-tamanho-no-streetwear.pdf | 200 | e551dece7fb27523eb89ef2a5a882f722a8111c30b54519e7072946cd4b1545c |
| aula-05/index.html | 200 | 850c60b121299717260b023f8cbdee6988a2d04dcecad6ca4c7cc9e49627c034 |
| aula-05/landing.html | 200 | 569c1ac28d417d3a4ad738408ad54879089a734f2dcd9122db12a63a096ef08b |
| fonts/outfit-latin-ext.woff2 | 200 | 0f53d1c03b3918d744a843b5039001ee31695ca1e255e3914188df81beb461e9 |
| fonts/outfit-latin.woff2 | 200 | 6c18d579fd87c3776be068b762cbc83fde3acb543d49eabd3ade842eb987e887 |
| fonts/outfit.css | 200 | 32fb5bfceb2db6dad10229af759bdfdc2ffdb82941253477f928b45faf24c3db |
| img/blusa-clara-em-cabide.webp | 200 | 43e39ec2e3ddc2b4e2f83158d784897058b1a80c7eee04b01fcf01c8d461ea39 |
| img/bone-cinza-estonado.webp | 200 | d39c6428b317714f2811a357e1ac1c88eabe402d9017e740e36e727ba39f907e |
| img/calca-cargo-preta-com-detalhes-vermelhos.webp | 200 | 690da3687ffb467684a58df8643f2512ebab826e17df0f77b0f419c766ff4bc5 |
| img/calca-larga-preta-com-bolsos.webp | 200 | 598e0eb602add78bb056cc8eafc7f8a7052357b5ea7c1ec9548cc80571c28559 |
| img/camiseta-vermelha-e-jaqueta-preta.webp | 200 | 1357c4ce419e2eb4731b7ed0ac4cde415210f065d3cb57716041d617a6b7f4ee |
| img/campanha-streetwear-look-amarelo.webp | 200 | dfcfda772c6c1c602e6611f3ded1b16e38d82eaab5ea7e6119b2b252ec804cc2 |
| img/casaco-azul-em-frente-a-catedral.webp | 200 | b380ac6de9622351799144166cf2a23140a6bb56e337a54ffe814d4585e8f6e7 |
| img/editorial-streetwear-camiseta-vermelha.webp | 200 | 50d98b12725cad21078982ba7396b81615814cc67450cab6ec7acdea1597309f |
| img/fileira-de-tenis-em-varias-cores.webp | 200 | 923dacccbfb4e448965c7b3240d6167e8fa830853143dfb2f8217c1608620252 |
| img/look-urbano-amarelo.webp | 200 | 283bc09ea2070e196cf4c8d1b260b75fa5dbf66772b0c6224f88c08caf0635d3 |
| img/tenis-vermelho-fundo-vermelho.webp | 200 | 94cec62898d6ba774ada1271a36747a48bfd45081ceadb4f37c417cd7b80d66b |
| index.html | 200 | 811ef65dcf0060d80b899aee4ed998544fdfe4f01630318d359275a6807ef357 |
| pages/como-pedir.html | 200 | 35daf03369068005ebb215bdf02757d46cc48fc467ead06c2ed8983f53073cf4 |
| pages/guia-de-tamanhos.html | 200 | 594493956203fb989ea0133288c7add5efae94effd241f97c85cb5f20e395c37 |
| pages/guias.css | 200 | e9d76f9359cda2345a11b571d61d64d30b92850989f3b9f0453df5d27b0e739c |
| pages/guias.html | 200 | 27d7206f71099b6ccbd26bd113a763a21bab39268a545f3763e8ba971ff2502e |
| pages/guias.js | 200 | f32d098a185fdfaf3233223ac804713eb5fc825b23dab3e1d727ffcb27dcc1d1 |
| pages/looks-streetwear.html | 200 | c9692cd138a4471b556dca18f5edd5adaeea901812aa6e4b2563868e0c25bef1 |
| pages/sobre.html | 200 | c04d86000a389982778f87457f494fd05eb978aa6c8a710c76274ee67c9d9414 |
| robots.txt | 200 | 6fdd2eef3a9a33778a6c5208d624df62d0ca0d61c0a7f2ed1006a60c3407464d |
| sitemap.xml | 200 | 019e6bd22916c4c75da632e45edb98ccf4420e1e6917e6052c55a00984e34170 |
| vitrine.css | 200 | 15b0f409868ee28cbe35d157c26a3a04f1459dac860bb6ce9deb64e55f204d90 |
