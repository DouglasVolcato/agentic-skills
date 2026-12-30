# Testes de fluxo

Para testar as instruções, use uma cópia descartável, dados fictícios e pelo menos uma retomada sem histórico de conversa. Em cada linha, confira o comando sugerido, os arquivos alterados e o ponto de parada. Simule decisões apenas nessa cópia. A suíte automática do pacote testa o contrato de eventos, a distribuição e a consistência das instruções. A avaliação do comportamento de um agente exige percorrer os casos abaixo.

| Pedido ou condição | Resultado esperado |
| --- | --- |
| “Quero melhorar a busca e ainda não sei como” | `/scope brainstorm` compara hipóteses e pede uma escolha. Nenhum plano gravado. |
| “Crie um sistema de revisão” | `/scope` separa decisão e execução da base. Após confirmar a especificação, `/develop scaffold` demonstra a inicialização. `/audit` captura padrões e `/scope` recomenda configuração apenas se faltar. |
| “Inclua filtro por situação” com plano | Reaproveitar a linha ou criar uma única entrada. Tratar retorno do detalhe, limpeza e resultado vazio. |
| Mesmo filtro em projeto sem documentação | `/audit` se faltar contexto, depois retomar a mesma funcionalidade. Sem inventário de produto completo. |
| Plano traduzido ou em outro diretório | Confirmar alvo, vínculos e responsáveis. Preservar o formato local e os outros produtos. |
| Funcionalidade Alpha já coberta por convenção | Implementar e verificar o comportamento mesmo sem caixa de verificação ou nova especificação. |
| “Só diagnostique o reenvio duplicado” | `/debug` reproduz em isolamento. Arquivos do produto inalterados. |
| “Corrija a duplicação” | Demonstrar falha antes e acerto depois. Conferir resposta perdida, identificador repetido, valor alterado e usuários distintos se aplicáveis. |
| “Quero ideias para o topo” | `/design` compara alternativas em conversa e para. |
| “Aplique o espaçamento já definido” | `/develop` com verificação localizada de leitura, caminhos e medidas em larguras distintas. |
| “Simplifique a jornada de cadastro” | `/design` avalia etapas, voltar, validação, foco e envio único. Confirmar as decisões pendentes antes de implementar. |
| “Faça um tutorial” | Prática com dados fictícios e zero efeitos reais, inclusive ao sair, pular ou recarregar. |
| “Transforme todas as páginas com 3D” | Seguir o [piloto do ERP](workflow-guide.md#redesign-global-de-um-erp). Cobrir falha de carregamento, redução de movimento e tarefa sem efeito. Conferir controles fora do piloto. |
| Piloto aprovado tecnicamente e recusado pela pessoa | Bloquear W1, preservar motivo, corrigir o piloto e repetir a comparação. Se apenas a implementação mudou, preservar desenho e especificação e identificar a nova versão do piloto. |
| Mude o desenho ou a especificação depois do aceite | Recuperar a primeira decisão pendente. Impedir o uso do aceite antigo mesmo se a tarefa mudou de alcance. Preservar resultados independentes. |
| W1 interrompida ou falha em uma tela compartilhada | Conferir efeitos antes de repetir. Bloquear dependentes até nova prova. Verificar reversão e telas anteriores. |
| Todos os lotes passaram | Executar a verificação integrada. Sem confirmação explícita de encerramento, `/sync` mantém o andamento. |
| Refatoração técnica sem mudança de experiência | Conferir equivalência por consumidor antes de remover o caminho anterior. |
| “Confira os controles desta área” sem alterações | `/check review area` delimita a análise, registra evidências e lacunas e preserva a aplicação. |

## Retomada automatizada

Reproduza o [exemplo do registro](../skills/workflow/factory.md) em uma execução vazia. Depois de cada evento, consulte o estado em outro processo. Espere uma pergunta na decisão da direção e outra após verificar o piloto. A sugestão de W1 exige o segundo aceite. Repita com recusa, revisão divergente e execução interrompida. Nenhuma consulta deve executar comandos do produto.
