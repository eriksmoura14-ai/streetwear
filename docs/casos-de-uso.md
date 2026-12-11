# Casos de uso — NOIR STREET

```mermaid
flowchart LR
 V["Visitante / Cliente"]
 A["Administrador / Editor"]
 subgraph S["Sistema NOIR STREET"]
 U1([Explorar coleção])
 U2([Filtrar produtos])
 U3([Consultar tamanhos])
 U4([Adicionar peça ao carrinho])
 U5([Selecionar tamanho])
 U6([Preparar pedido])
 U7([Revisar carrinho])
 U8([Baixar e-book])
 U9([Enviar dúvida])
 U10([Validar formulário])
 U11([Atualizar conteúdo])
 U12([Publicar versão])
 end
 V --- U1 & U3 & U4 & U6 & U8 & U9
 U2 -. "«extend»" .-> U1
 U4 -. "«include»" .-> U5
 U6 -. "«include»" .-> U7
 U9 -. "«include»" .-> U10
 A --- U11 & U12
```

O visitante não precisa de conta. O administrador modifica arquivos no GitHub e publica versões pelo GitHub Pages; não há painel administrativo na loja. O WhatsApp é externo ao sistema. O relacionamento include indica uma etapa necessária; extend indica uma ação opcional.