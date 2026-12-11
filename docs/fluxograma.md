# Fluxograma — contato e conversão

```mermaid
flowchart TD
 A([Início]) --> B[Abrir catálogo ou guia]
 B --> C[Acessar contato]
 C --> D[Preencher nome, e-mail, interesse e mensagem]
 D --> E{Campos válidos?}
 E -- Não --> F[Corrigir campos]
 F --> D
 E -- Sim --> G[Preparar mensagem]
 G --> H[Abrir WhatsApp]
 H --> I{Cliente confirma envio?}
 I -- Não --> J([Encerrar sem envio])
 I -- Sim --> K[Enviar mensagem na conversa]
 K --> L([Aguardar atendimento])
```

A loja não confirma automaticamente a entrega da mensagem. O download do e-book continua disponível diretamente na página de guia.

## Fixação — Aula 6, parte 1

1. O mapa mostra como as páginas e seções se conectam. O fluxograma acompanha as ações e decisões de uma jornada.
2. Atores são papéis externos que interagem com o sistema. Visitantes consultam a loja e preparam pedidos. Editores e administradores atualizam e publicam conteúdo.
3. O losango indica decisão. Se os campos estiverem válidos, a loja prepara a mensagem. Se houver erro, a pessoa volta ao formulário.
4. A auditoria encontrou a campanha acessível pelo endereço direto, porém sem entrada a partir do guia. O mapa revisado registra esse caminho. A troca de diagramas com outra equipe aguarda participação externa.
