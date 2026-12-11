# Administração web — Aula 7

## KPIs
| Indicador | Cálculo | Ação se resultado baixo |
|---|---|---|
| CTR da campanha | Cliques no CTA / impressões × 100 | Rever gancho e posição |
| Conversão | Envios confirmados ou downloads / visitas à landing × 100 | Simplificar jornada |
| Tempo médio de leitura | Tempo engajado / visitas medidas | Melhorar conteúdo e escaneabilidade |
| Rejeição | Sessões sem engajamento / sessões × 100 | Alinhar promessa e destino |

Não há dados reais de analytics confirmados. Cliques para WhatsApp não equivalem a mensagens enviadas. Adotar ferramenta de medição com privacidade antes de publicar números.

## Permissões
Administrador: gerencia repositório, publicação e acessos. Editor: revisa e aprova alterações. Autor: prepara conteúdo em branch própria. QA: verifica links, acessibilidade e formulários. Erik acompanha o projeto; os demais responsáveis aguardam confirmação. Não compartilhar senhas.

## Fluxo
Rascunho → revisão de texto, links e mídia → aprovação → commit → publicação → conferência da versão pública.

## Manutenção
- [x] Links internos, âncoras e downloads conferidos.
- [x] Formulário válido e inválido verificado com o destino interceptado.
- [x] Oito páginas conferidas a 320, 390, 768 e 1366 px.
- [x] Descrições, numeração e cálculo de totais conferidos no site. Estoque real e valores comerciais atuais dependem do atendimento.
- [x] Alt, carregamento das imagens e títulos conferidos.
- [x] Histórico da main preservado no GitHub. A publicação é registrada nas [evidências](testes.md).

O XML existente em aula-05 é um arquivo de importação, não comprovação de backup exportado de um WordPress ativo. Configurações, usuários, métricas e moderação de um WordPress real precisam ser realizados no painel correspondente.

Na auditoria atual, a fonte externa gerava erro de carregamento no Chromium. O site passou a servir a própria Outfit no GitHub Pages, com a licença do projeto da fonte.
