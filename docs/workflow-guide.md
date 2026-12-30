# Guia de uso

O [roteador](../skills/workflow/SKILL.md) lê o contexto e recomenda o próximo pedido. Pode começar por qualquer skill. Cada etapa termina com um resultado para revisar, uma dúvida ou um impedimento. Uma recomendação de próximo passo nunca concede permissão.

## Exemplo de ponta a ponta

Uma oficina quer reduzir as ligações de clientes que desejam saber o andamento do conserto.

| Etapa | Pedido ou ação | O que avaliar antes de continuar |
| --- | --- | --- |
| 1 | `/scope brainstorm acompanhamento do conserto` | Comparar, por exemplo, aviso de mudança de estado e consulta pelo cliente. Escolher uma alternativa. |
| 2 | `/scope Planeje a consulta pelo cliente` | Quem pode ver o quê? O cliente reconhece o andamento e sabe quando precisa agir. A oficina registra a atualização. |
| 3 | `/design consulta do conserto` | Comparar os percursos no celular e no desktop. Distinguir orçamento pendente, já aprovado e preço alterado. Escolher a direção e revisar a proposta completa antes de aprovar aquela versão. |
| 4 | `/architect aprovação de orçamento` | Ligar os critérios `UX-N` aos `AC-N`. Conferir preço, validade e acesso ao confirmar. Mostrar a diferença e obter nova confirmação se o preço mudar. |
| 5 | `/develop aprovação de orçamento` | Implementar o fluxo e a recuperação. Se a resposta se perder, consultar o estado da aprovação antes de repetir. |
| 6 | `/check verify aprovação de orçamento` | Observar o resultado real com dados fictícios. Uma resposta tardia não apaga texto digitado depois. Um envio confirmado produz um único efeito. |
| 7 | `/test aprovação de orçamento` | Cobrir as condições de risco. Comparar o mesmo orçamento no detalhe, histórico e resumo respeitando período, escopo e tempo de atualização. |
| 8 | `/check review aprovação de orçamento` | Relacionar os achados às alterações e declarar os limites da revisão. |
| 9 | `/document pr` | Separar comportamento observado, riscos e verificações pendentes. |
| 10 | `/sync` | Atualizar só o contexto afetado. Se uma tela saiu de uso, apontar a decisão a rever e preservar o histórico. |

A sequência ilustra uma entrega de maior risco. Aplique as etapas pertinentes ao pedido. Um pedido de ideias pode terminar na primeira linha. Uma alteração de texto com padrão conhecido pode seguir direto para implementação.

## Como adaptar

- **Projeto novo**. Depois do escopo, decidir a base em `/architect`, criar a estrutura em `/develop scaffold` e mapear o que existe em `/audit`. Usar `/develop tooling` para as ferramentas escolhidas. Antecipar `/design` quando a experiência muda a decisão técnica.
- **Projeto existente**. Começar com o contexto disponível. Se faltar informação numa área, usar `/audit <área>`. Em projeto com escopo, `/scope` sem argumento reconcilia o plano e `/scope <funcionalidade>` inclui uma entrega.
- **Bug**. Usar `/debug` para reproduzir, isolar a causa, corrigir e repetir a observação. Acionar `/test` se ainda faltar um teste de regressão. Se o problema for uma decisão em aberto, voltar a quem a define.
- **Revisão de área**. `/check review area consulta do conserto` examina controles e requisitos mesmo sem alterações. A revisão é estática. `/check verify` exige observação da execução. O modo `both` verifica e oferece revisar as alterações depois do sucesso.
- **Tutorial**. Comparar tarefa sem ajuda, dica e prática guiada. A prática usa dados fictícios isolados, sem gravações, envios, filas ou telemetria real. Se o isolamento for incerto, usar um roteiro estático.
- **Experiência visual**. Usar movimento ou 3D quando ajudarem a entender a tarefa. Conferir o mesmo exemplo em condições de movimento reduzido, sem aceleração gráfica e com controle acessível. Manter a ação disponível e a seleção reconhecível.

O nível da funcionalidade prevalece sobre o padrão do projeto. `Prototype` inclui autoverificação. `Alpha` acrescenta verificação em execução. `Beta` inclui testes. `GA` acrescenta revisão e documentação. Registrar lacunas, inclusive quando o engenheiro dispensa uma etapa.

## Arquivos e responsabilidades

Respeite a base existente no espaço de trabalho. Os exemplos assumem `docs/`. Quando essa pasta publica documentação, use `.workflow/`. A presença isolada de `.workflow/runs/` não muda a base.

| Registro | Responsabilidade |
| --- | --- |
| `scope/` | `/scope` organiza o plano. As etapas atualizam somente o progresso que conseguem demonstrar. |
| `AGENTS.md` da raiz ou área | `/audit` cria contexto. `/sync` reconcilia mudanças pontuais. Ponteiros específicos de um cliente são opcionais. |
| `design/<alvo>.md` | `/design` registra uma revisão proposta ou aprovada. Mudanças de conteúdo reabrem a decisão. |
| `design.md` e tema real | `/develop` mantém convenções visuais e valores no sistema do produto. |
| `specs/` | `/architect` registra as decisões. Uma hipótese autorizada em `/develop` permanece `Assumed` até ratificação. |
| `verify.md` e `reviews/` | `/check` identifica o que foi observado ou revisado na versão correspondente. |
| Testes e preferências | `/test` aproveita o projeto. Uma verificação alternativa fica explícita. |
| PR, changelog, notas e incidentes | `/document` escreve para os leitores da entrega. |

## Retomada por outro agente

Leia a tarefa, a revisão, os critérios e a evidência atual. Volte ao primeiro ponto afetado se a base mudou. Preserve resultados independentes. Verifique o estado antes de repetir qualquer ação interrompida.

Uma fábrica pode usar o [contrato de eventos](../skills/workflow/factory.md). O executor guarda a pergunta em local privado e envia apenas o seu identificador. A referência aponta para uma decisão de uma revisão específica. A aprovação do desenho não autoriza publicação. Quem recebe `review_next` confere permissões e evidências antes de iniciar o próximo modo. O utilitário é opcional.
