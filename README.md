# TechDir

<p align="center">
  <strong>Diretório público que apresenta profissionais de TI brasileiros, conectando talentos a empresas e recrutadores.</strong><br>
  <em>Talento brasileiro de tecnologia, conectado ao mundo.</em>
</p>

<p align="center">
  <a href="https://techdir.com.br"><img src="https://img.shields.io/badge/Website-techdir.com.br-blue?style=flat-square" alt="Website"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/techdirbr/techdir.com.br?style=flat-square" alt="Licença"></a>
</p>

---

## 📖 Sumário

- [Introdução](#-introdução)
- [Funcionalidades-chave](#-funcionalidades-chave)
- [Arquitetura](#-arquitetura)
- [Instalação](#-instalação)
- [Exemplos de uso](#-exemplos-de-uso)
- [Referência de API](#-referência-de-api)
- [Desenvolvimento](#-desenvolvimento)
- [Testes](#-testes)
- [Implantação](#-implantação)
- [Contribuição](#-contribuição)
- [Comunidade e suporte](#-comunidade-e-suporte)
- [Roadmap](#-roadmap)
- [Licença](#-licença)

## 🌟 Introdução

O TechDir é uma rede profissional bilateral de oportunidades: profissionais de tecnologia constroem uma presença contínua, apresentam competências, experiências, certificações, portfólios e disponibilidade; empresas e recrutadores encontram talentos, acompanham profissionais e divulgam oportunidades.

A plataforma é pensada primeiro para profissionais brasileiros de TI, com alcance global. O acesso à rede, aos perfis e ao networking é gratuito para profissionais e empresas; a monetização vem de serviços especializados de recrutamento, hunting, seleção, intermediação, executive search, RPO e formação de equipes.

> **Status:** projeto em fase de especificação e bootstrap estrutural. As pastas e configurações do monorepo já foram criadas (veja [`docs/development/monorepo-bootstrap.md`](docs/development/monorepo-bootstrap.md)), mas ainda não há aplicação executável neste repositório; a especificação vigente fica em [`pentapro/`](pentapro/) e o material de origem em [`docs/`](docs/).

## ✨ Funcionalidades-chave

Capacidades planejadas para o produto, conforme a documentação de produto e arquitetura:

- **Presença profissional contínua:** perfil de profissional de TI com experiências, competências, certificações, portfólio, disponibilidade e objetivos.
- **Rede bilateral:** relacionamento entre profissionais, empresas e recrutadores que continua além de um processo seletivo.
- **Descoberta e busca:** busca e ranking de talentos com filtros de domínio, taxonomia de skills e geolocalização.
- **Oportunidades e recrutamento:** vagas, candidaturas, matching, talent pools, avaliações, agendamento, contratação e CRM de recrutador.
- **Contato intermediado:** comunicação e chat com protocolo versionado, sem exposição pública de e-mail ou telefone.
- **Confiança e privacidade:** verificação, moderação, antifraude, consentimento e minimização de dados (LGPD).
- **Serviços comerciais:** sourcing/hunting, recrutamento especialista, recrutamento internacional, intermediação, executive search e RPO-lite.
- **Ecossistema multiplataforma:** Web, Android, Desktop, extensão de navegador, API backend e servidor MCP para agentes de IA.
- **Multilíngue:** português, inglês, alemão, espanhol, francês e italiano (planejado).

## 🏗️ Arquitetura

O TechDir será organizado como um **monorepo** com aplicações, servidores, crates Rust compartilhadas e pacotes TypeScript. A árvore abaixo é a **estrutura-alvo e já criada** definida em [`docs/techdir-architecture-bootstrap.md`](docs/techdir-architecture-bootstrap.md); as pastas existem, mas nenhuma aplicação foi implementada ainda. Os crates planejados só viram membros compiláveis do workspace quando tiverem consumidor, teste ou fronteira real.

```text
apps/
  web/                 # Next.js + TypeScript
  android/             # Kotlin + Jetpack Compose
  desktop/             # Rust + Iced
  browser-extension/   # WXT + React + TypeScript
  api/                 # Rust + Axum
  mcp-server/          # Rust + RMCP
crates/
  foundation/          # identidade, conta, perfil, organização, autorização, notificação, mídia, privacidade, consentimento, auditoria
  professional/        # talento, carreira, taxonomia de skills, disponibilidade, relacionamento, endorsements, comunidade, atividades
  recruitment/         # oportunidades, candidaturas, matching, talent pools, recrutamento, avaliações, agendamento, contratação, CRM
  intelligence/        # busca, recomendação, ranking, geolocalização, analytics
  trust/               # confiança, verificação, moderação, antifraude
  communication/       # chat (core, protocolo, transporte, armazenamento) e mensageria
  infrastructure/      # cliente de API, WebSocket, sincronização, offline, cache, configuração, feature flags, i18n, telemetria, criptografia
  server/              # aplicação, persistência SQLite, adaptador de autenticação, jobs e configuração do servidor
  bindings/            # adaptadores WASM e UniFFI (TechDir e Chat)
packages/
  api-client-ts/       # cliente TypeScript da API
  api-contracts/       # artefatos OpenAPI e contratos de eventos
  design-tokens/       # tokens de design compartilhados
  ui-web/              # componentes Web compartilhados
  config-typescript/   # configuração TypeScript compartilhada
  config-eslint/       # configuração ESLint compartilhada
```

Princípios arquiteturais:

- **Backend como autoridade:** autenticação, autorização definitiva, dados protegidos, integridade transacional e operações privilegiadas ficam no servidor.
- **Núcleo Rust compartilhado:** regras de domínio e protocolos reutilizados entre plataformas via WASM (Web/extensão), UniFFI (Android) e Rust nativo (Desktop).
- **Monólito modular primeiro:** sem microserviços, Kafka ou Kubernetes antes de necessidade operacional comprovada.
- **Contratos explícitos:** OpenAPI gerado a partir do Rust (Utoipa), eventos WebSocket versionados, chaves de idempotência, códigos de erro estáveis e paginação por cursor.
- **Sem generalização prematura:** o foco é o TechDir; uma eventual extração futura de componentes é oportunidade posterior, não tarefa atual.

A fundamentação completa está em [`docs/techdir-architecture-bootstrap.md`](docs/techdir-architecture-bootstrap.md) e será consolidada em [`pentapro/project/architecture.md`](pentapro/project/architecture.md).

## 📦 Instalação

> As pastas e configurações do monorepo já foram criadas, mas ainda não há aplicação executável. Os comandos de build/execução das aplicações serão adicionados quando os scaffolds forem criados, nas sprints seguintes.

Pré-requisitos do stack escolhido:

- Rust 1.100.1 (fixado em `rust-toolchain.toml`)
- Node.js >= 22 + pnpm >= 10 (versão fixada em `packageManager`)
- Android SDK + JDK/Gradle (app Android; wrapper ainda não criado)
- `just` (opcional, para os comandos padronizados)
- Python 3.12+ apenas para scripts de manutenção do PentaPRO, quando aplicável

```bash
# Clone o repositório
git clone git@github.com:techdirbr/techdir.com.br.git

# Verifique a estrutura/configurações do monorepo (não inicia nenhuma aplicação)
just bootstrap
just check
```

## 🛠️ Exemplos de uso

> Pendente: serão documentados quando a primeira jornada vertical da aplicação Web existir.

## 📚 Referência de API

> Pendente: a API HTTP será documentada em OpenAPI gerado a partir do Rust (Utoipa), com os artefatos publicados em `packages/api-contracts/`.

## 💻 Desenvolvimento

O repositório segue a metodologia PentaPRO: a especificação em cinco dimensões fica em [`pentapro/`](pentapro/), e a documentação de origem em [`docs/`](docs/).

Leitura recomendada para começar:

1. [`pentapro/process/index.md`](pentapro/process/index.md) — estado da especificação e próxima ação.
2. [`pentapro/changes/techdir-launch-foundation/product.md`](pentapro/changes/techdir-launch-foundation/product.md) — propósito, usuários e escopo.
3. [`pentapro/changes/techdir-launch-foundation/project.md`](pentapro/changes/techdir-launch-foundation/project.md) — arquitetura do monorepo.
4. [`docs/development/monorepo-bootstrap.md`](docs/development/monorepo-bootstrap.md) — o que já foi criado e o que falta.
5. [`AGENTS.md`](AGENTS.md) — convenções de trabalho para agentes de IA.

O desenvolvimento, o código e os artefatos de arquitetura são escritos em inglês. Por decisão do projeto (`DEC-022`), seis artefatos da raiz são mantidos em português: este README, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `THIRD_PARTY_NOTICES.md` e `LICENSE` (no LICENSE, o texto oficial em inglês da MIT prevalece; a tradução é informativa).

```bash
# Validação atual: estrutura do monorepo + metadata do workspace Rust.
# Comandos de build/lint/execução das aplicações entram com os scaffolds.
just check
```

## 🧪 Testes

> Pendente: a estratégia de testes (unitários, integração, contrato, e2e por plataforma) será definida no primeiro incremento e registrada em [`pentapro/proof/`](pentapro/proof/).

## 🚀 Implantação

> Pendente: ambientes, pipeline e operação serão definidos em [`pentapro/production/`](pentapro/production/) antes do primeiro deploy.

## 🤝 Contribuição

Este é um projeto em fase inicial. As diretrizes de contribuição estão em [`CONTRIBUTING.md`](CONTRIBUTING.md); enquanto a especificação não for consolidada, as decisões vigentes vivem em [`pentapro/changes/techdir-launch-foundation/project.md`](pentapro/changes/techdir-launch-foundation/project.md) (a baseline em [`pentapro/project/decisions.md`](pentapro/project/decisions.md) continua scaffold pendente). O fluxo de contribuição externa ainda não está aberto.

## 💬 Comunidade e suporte

- **Site:** [techdir.com.br](https://techdir.com.br)
- **GitHub:** [github.com/techdirbr/techdir.com.br](https://github.com/techdirbr/techdir.com.br)
- **Segurança:** relate vulnerabilidades em particular, conforme [`SECURITY.md`](SECURITY.md) — não abra issue pública com dados sensíveis.
- **Conduta:** este projeto segue o [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

## 🗺️ Roadmap

O roadmap vive com a especificação: consulte [`pentapro/process/index.md`](pentapro/process/index.md) para o estado atual e a próxima ação, e [`docs/`](docs/) para os planos de negócio e arquitetura que orientam o lançamento.

## 📄 Licença

Distribuído sob a licença MIT. Consulte [`LICENSE`](LICENSE) para mais informações.

---

<p align="center">
  Feito com ❤️ pela equipe TechDir.
</p>
