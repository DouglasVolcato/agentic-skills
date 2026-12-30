# Convenções de autoria

## Quando alterar uma skill

Cada comando atende a uma decisão ou tarefa distinta. Acrescente um princípio ao comando responsável e um caso verificável a quem valida a entrega. Mantenha referências longas ou específicas fora do caminho comum. Diga em que situação ler cada arquivo opcional.

- Escreva a instrução operacional em inglês. Responda no idioma do pedido. Preserve comandos, nomes de campos e identificadores de critérios.
- Use condições observáveis. Indique o que examinar, quando perguntar, o que registrar e onde parar.
- Aproveite decisões válidas. Apresente alternativas reais e recomende uma com justificativa quando houver uma escolha de produto ou de engenharia. Para escolher uma operação, mostre os modos disponíveis sem executar um por conta própria.
- Descreva a capacidade necessária. Deixe comandos específicos em exemplos ou adaptadores opcionais. Indique o limite da evidência quando faltar uma ferramenta.
- Mantenha cada diretório utilizável isoladamente. Referências locais usam caminhos relativos à raiz da skill. Preserve a igualdade dos blocos compartilhados e os limites de tamanho.
- Comece a resposta pelo resultado. Aponte o arquivo, a lacuna relevante e o próximo pedido ou pergunta. Gere o evento de fábrica somente quando solicitado. Leia o [contrato](../skills/workflow/factory.md) ao alterar esse formato.

## Antes de publicar

Mantenha os testes locais. Nunca inclua GitHub Actions em projetos, modelos ou pacotes, nem recomende, habilite ou dispare execuções. Verifique os gatilhos existentes antes de enviar alterações ou abrir uma solicitação de integração. Se houver risco de execução, pare antes da publicação e informe o motivo.

Confira o diff e os exemplos. Execute `npm test` na raiz para verificar tamanho, metadados, referências locais e o contrato de retomada. Ensaie o comportamento alterado num projeto descartável com dados fictícios. Verifique também a pausa, o que foi gravado e o que deve permanecer intacto. Mantenha manifesto e pacote na mesma versão.
