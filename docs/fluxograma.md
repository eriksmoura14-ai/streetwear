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