# Histórico de versões

## 1.2.0

Continuam disponíveis as mesmas 11 skills. A execução manual segue independente de ferramentas específicas.

- O pacote exclui o workflow herdado de GitHub Actions. Cada skill orienta a validação local e evita disparos remotos em todos os projetos.

- O roteiro distingue brainstorm de produto, projeto novo, funcionalidade com ou sem plano, diagnóstico, correção, revisão visual, mudança de jornada, redesign global e refatoração técnica.
- Projetos novos separam a decisão da base, a criação da estrutura, a captura de padrões e a configuração opcional. Projetos existentes reaproveitam documentos locais e decisões atuais.
- O redesign global organiza superfícies e lotes em um plano. A direção visual e a expansão do piloto exigem decisões distintas. Cada unidade preserva evidências, alternativa sem efeitos e reversão. A verificação integrada antecede o encerramento.
- Especificações novas ou alteradas registram revisão e confirmação. Projetos anteriores podem usar a decisão comprovada da mesma versão. Concluir verificações mantém o encerramento sob controle do responsável.
- O registro opcional aceita respostas e recusas, preserva o modo e a unidade e bloqueia dependências desatualizadas. Na retomada de registros antigos, o executor pede os dados ausentes. Integrações devem tratar `review_answer` e fornecer o modo de destino quando aplicável.

## 1.1.0

As 11 skills mantêm os mesmos nomes. A atualização preserva o trabalho já registrado no projeto.

- `/scope` separa as decisões de produto das escolhas visuais. `/workflow` indica o ponto de retomada e os riscos relevantes.
- `/audit` e `/sync` distinguem fluxos ativos de exemplos antigos. `/architect` considera volume, custo de falha, condições que podem mudar e os efeitos sobre registros relacionados.
- `/design` e `/develop` tratam resposta incerta, rascunhos recentes, acessibilidade, troca de conta e alternativas para gestos ou 3D. Tutoriais usam prática isolada ou instruções estáticas.
- `/check` apresenta os quatro modos no idioma do pedido. `/test` verifica as situações de risco e a consistência entre representações. `/debug` reconstrói a ordem de uma falha intermitente.
- `/document` distingue resultado observado, hipótese e limitação conhecida.
- O registro opcional aceita `mode`, `next_mode`, `question_id`, `evidence` e `depends_on`. O adaptador lê eventos anteriores e pede esclarecimento quando a decisão ou o próximo modo estão incompletos. Atualize o leitor antes de enviar campos novos.

## 1.0.0

Primeira versão do Agentic Skills, com os dez comandos derivados do JS Mastery, `/design` e registro opcional de execução.
