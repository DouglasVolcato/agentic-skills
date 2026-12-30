# Agentic Skills

**Versão 1.1.0** · [O que mudou](CHANGELOG.md) · [Exemplo de ponta a ponta](docs/workflow-guide.md)

Onze skills para explorar uma ideia, decidir como a experiência vai funcionar e entregar software com evidências. O pacote mantém os dez comandos do [JS Mastery](https://github.com/DouglasVolcato/jsmastery-skills/tree/4a3503b12e407e24febfd82b65c31a08db08a5cc) e acrescenta `/design`.

**Para escolher o que construir, use `/scope`. Para escolher como a pessoa vai usar o produto, use `/design`.** Se a dúvida for por onde começar, `/workflow` lê o contexto e sugere uma sequência com exemplos de pedidos. Você revisa uma saída por vez.

## Instalação

Copie os diretórios desejados de [skills/](skills/) inteiros, com referências e metadados, para a pasta de skills do seu agente. A execução manual dispensa instalador, runtime e plugins adicionais. A escolha da tecnologia do produto fica com a equipe.

Se preferir o instalador de Agent Skills e tiver acesso autenticado ao repositório, execute no projeto de destino.

```sh
npx skills@latest add DouglasVolcato/agentic-skills
```

Para o Claude Code, acrescente `-a claude-code`. Há também um [manifesto de plugin para Codex](.codex-plugin/plugin.json). No Codex, invoque pelo seletor ou com `$scope`, `$design` e os demais nomes. Aqui usamos a notação `/skill`. Se o JS Mastery também estiver instalado, selecione a versão do Agentic Skills para evitar ambiguidade entre nomes iguais.

O pacote é independente dos plugins Design Skills e Code Master. As instruções operacionais estão em inglês e as respostas seguem o idioma do pedido. Nenhum framework web específico é obrigatório.

## Comece com um pedido

```text
/scope Conheço donos de pequenas oficinas e quero criar um SaaS.
Ainda não sei qual problema resolver. Compare oportunidades e pare para eu escolher.
```

A exploração leva a hipóteses, alternativas, uma recomendação e um experimento. Só a escolha de planejar gera escopo. Para um produto definido, vá direto ao planejamento. Em projeto existente, `/scope` sem argumento reconcilia o andamento.

```text
/design Para o primeiro acesso ao app de metas, compare uma dica visual
com uma prática guiada. Mostre celular e desktop. Não grave nada na conta.
```

A proposta fica em `docs/design/<alvo>.md`, com revisão e critérios observáveis. Revise o conteúdo e, se estiver de acordo, peça por exemplo `/design Aprovo a v1 de primeira-meta`. Uma mudança posterior exige revisar a nova versão. A demonstração usa dados fictícios em memória ou um roteiro estático. Ações reais ficam fora da prática.

```text
/workflow Preciso de uma landing page para explicar uma automação em 3D.
Quero o roteiro, uma alternativa leve para celular e os pontos de revisão.
```

## O papel de cada skill

| Skill | Entrega para revisar |
| --- | --- |
| [`/workflow`](skills/workflow/SKILL.md) | Roteiro mínimo, resultado esperado, critério de revisão e pedido copiável. Somente leitura. |
| [`/scope`](skills/scope/SKILL.md) | [Brainstorm de produto, SaaS ou funcionalidade](skills/scope/modes/explore.md), MVP e escopo vivo em `docs/scope/`. |
| [`/audit`](skills/audit/SKILL.md) | Contexto observado em `AGENTS.md`, padrões de interface e comandos do projeto. |
| [`/design`](skills/design/SKILL.md) | Alternativas visuais, jornadas, formulários, estados e critérios `UX-N`. [Tutoriais, motion e 3D](skills/design/experience.md) entram conforme a tarefa. |
| [`/architect`](skills/architect/SKILL.md) | Decisão em `docs/specs/`, vínculo da revisão visual aos critérios `AC-N`, permissões e casos negados. |
| [`/develop`](skills/develop/SKILL.md) | Implementação, autoverificação e convenções em `design.md`. Valores de estilo no tema do produto. |
| [`/check`](skills/check/SKILL.md) | `verify` confere o fluxo real. `review` revisa a mudança. [`review area`](skills/check/modes/area.md) confere controles mesmo sem alterações pendentes. `both` verifica e oferece a revisão em seguida. |
| [`/test`](skills/test/SKILL.md) | Regressões de comportamento, interface, acessibilidade, isolamento de tutoriais e permissões conforme o risco. |
| [`/debug`](skills/debug/SKILL.md) | Reprodução, causa, correção mínima e nova conferência. |
| [`/document`](skills/document/SKILL.md) | Texto de PR, changelog, release ou análise de incidente baseado em evidências. |
| [`/sync`](skills/sync/SKILL.md) | Reconciliação de contexto e andamento. Aponta decisões desatualizadas para revisão. |

## Percursos curtos

- **Produto novo** · `/scope` → `/architect` da base → `/develop scaffold` → `/audit` → `/develop tooling`. Se o conceito visual afetar a escolha técnica, antecipe `/design`.
- **Nova interface** · Escopo se faltar → `/design` se a experiência estiver aberta → `/architect` se faltar decisão → `/develop` → validação → `/sync`. Uma referência suficiente dispensa nova exploração.
- **Projeto existente sem contexto** · Comece com `/audit`. Para um erro conhecido, siga com `/debug` e cubra a regressão.
- **Segurança** · `/check review area relatórios por organização` compara regras e controles existentes e deixa o relatório em `docs/reviews/`. A análise estática registra limites e não modifica a aplicação.

O nível do projeto ou da funcionalidade orienta a conferência. **Prototype** inclui autoverificação. **Alpha** adiciona `/check verify`. **Beta** adiciona `/test`. **GA** acrescenta `/check review` e `/document` conforme a entrega. Uma etapa ausente ou bloqueada fica explícita. `/sync` cuida do fechamento.

## Fábricas e retomada

O estado do projeto fica nos arquivos. Respeite a base existente, normalmente `docs/` ou `.workflow/` quando a documentação for publicada. A execução manual não depende de Node. Para uma fábrica, o [contrato de integração](skills/workflow/factory.md) inclui um utilitário opcional de registro e retomada em Node 18+, sem dependências.

O executor chama uma skill por vez e guarda eventos em `.workflow/runs/<run>.jsonl`. A pergunta fica no ambiente privado do executor. O log usa `question_id` para recuperá-la e `mode` e `next_mode` para retomar a operação correta. Por exemplo, `next: check` com `next_mode: review area` indica a revisão de uma área. Registros antigos sem dados suficientes pedem esclarecimento.

O executor confere a autorização, a revisão e as evidências antes de prosseguir. O utilitário apenas registra eventos e consulta o estado.

```sh
# A partir do projeto alvo, ajuste o caminho para o diretório instalado.
node skills/workflow/scripts/run-log.mjs resume oficina01
```

## Manutenção

Execute `npm test` na raiz deste pacote. A suíte verifica portabilidade, tamanho, metadados e comportamento do registro. Consulte o [guia de engenharia](docs/workflow-guide.md) e as [convenções de autoria](docs/conventions.md).

Base derivada de JavaScript Mastery sob [licença MIT](LICENSE). As adaptações integram descoberta de produto, design web e revisão defensiva.
