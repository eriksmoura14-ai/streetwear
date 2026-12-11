# Mapa de navegação — NOIR STREET

```mermaid
flowchart TD
 H[Início] --> P[Produtos]
 H --> F[Pagamento]
 H --> C[Contato]
 H --> G[Guia de tamanhos]
 H --> O[Como pedir]
 H --> S[Sobre a loja]
 H --> Lk[Guia de looks]
 H --> I[Índice de guias]
 I --> G & O & Lk
 Lk --> G
 Lk --> O
 P --> B[Blusas]
 P --> K[Calças]
 P --> A[Bandanas]
 P --> T[Tênis]
 P --> R[Carrinho]
 R --> W[WhatsApp]
 C --> L[Formulário de dúvida]
 L --> W
 G --> E[E-book PDF]
 O --> P
 G --> H
 O --> H
 S --> H
 G --> M[Banner da campanha]
 M --> D[Landing page]
 M --> H
 D --> E
 D --> G
 D --> H
```

A home reúne catálogo, pagamento e contato por âncoras. As páginas de guia, pedido e apresentação têm menu de retorno. O guia de tamanhos também leva à campanha em `aula-05/`. O índice reúne os três guias por categoria e assunto. O arquivo sitemap.xml é o índice técnico para buscadores; este diagrama representa os caminhos de navegação.