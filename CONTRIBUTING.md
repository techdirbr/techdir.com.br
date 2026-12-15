# Contribuindo

Obrigado por ajudar a construir o TechDir. Este repositório está em bootstrap; ainda não há aplicação executável. A contribuição externa ainda não está aberta: este guia vale para mantenedores e contribuidores autorizados.

> Este artefato é mantido em português (pt-BR) por decisão do projeto (`DEC-022`). Os demais artefatos técnicos seguem em inglês.

## Antes de começar

1. Leia o `AGENTS.md` da raiz e a especificação ativa em `pentapro/changes/techdir-launch-foundation/`.
2. Verifique os pré-requisitos com `just bootstrap`.
3. Confirme a estrutura do monorepo com `just check`.

## Princípios de trabalho

- Trabalhe no menor incremento coerente que atenda à especificação acordada; não crie crates vazios nem targets de conveniência que finjam funcionar.
- O backend é a autoridade de autorização e de dados protegidos; os clientes só pré-validam para a experiência do usuário.
- Mantenha dados públicos e privados estritamente separados; nunca exponha e-mail ou telefone privados em superfícies públicas, logs, fixtures ou erros.
- Adicione um crate/app somente quando houver consumidor, teste ou fronteira de domínio reais.
- Execute os checks do escopo alterado e informe no pull request os comandos exatos e a revisão verificada.

## Estrutura

Consulte `docs/development/monorepo-bootstrap.md` para o layout-alvo do monorepo e o estado atual do bootstrap.
