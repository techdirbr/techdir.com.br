# TechDir — Architecture & Bootstrap Plan

**Arquivo:** `techdir-architecture-bootstrap.md`  
**Versão:** 2.0  
**Data:** 14 de dezembro de 2026  
**Estratégia:** TechDir First — um único produto, um único monorepo, módulos compartilhados em Rust e foco no lançamento.

---

# 1. Objetivo deste documento

Este documento orienta um agente de codificação local a preparar e desenvolver o ecossistema completo do **TechDir**, concentrando o trabalho em um único repositório: `techdir.com.br`.

O objetivo imediato não é construir um framework genérico, template ou plataforma para terceiros. O objetivo é entregar o TechDir como produto real, com suas aplicações e serviços:

- Web;
- Android;
- Desktop;
- extensão de navegador;
- API backend;
- servidor MCP;
- bibliotecas Rust compartilhadas entre as aplicações;
- infraestrutura, testes, documentação e automação necessárias ao lançamento.

A arquitetura deve permitir que regras de domínio e componentes adequados sejam reutilizados entre plataformas, sem obrigar todas as aplicações a utilizar a mesma linguagem ou tecnologia de interface.

**A prioridade é lançar TechDir o mais rápido possível sem sacrificar limites arquiteturais importantes, segurança, qualidade funcional ou capacidade de evolução.**

Uma possível extração futura de componentes para um projeto independente chamado `develop-your-directory` será apenas uma oportunidade posterior, condicionada à existência de demanda real. Não deve gerar tarefas, abstrações, configurações ou processos adicionais durante o desenvolvimento atual.

## 1.1 Estratégia TechDir First

A estratégia está formalmente definida assim:

1. Todo o ecossistema TechDir será desenvolvido em um único repositório Git.
2. O repositório será organizado como monorepo, com aplicações e bibliotecas relacionadas.
3. A arquitetura interna será modular, com fronteiras de domínio e dependências controladas.
4. Rust será utilizado nos módulos compartilháveis quando houver benefício de reutilização, consistência, segurança ou desempenho.
5. Cada plataforma manterá sua interface e integrações nativas.
6. O produto será desenvolvido conforme as necessidades reais do TechDir, sem exigir generalização antecipada.
7. Não haverá um segundo repositório upstream, fork ou framework para manter nesta fase.
8. Não haverá obrigação de implementar sistema genérico de temas, plugins, múltiplas instâncias, taxonomias universais ou personalização arbitrária.
9. A documentação arquitetural será suficiente para orientar o trabalho e preservar decisões importantes, mas não deve se transformar em burocracia.
10. A extração futura de `develop-your-directory` só será iniciada se houver demanda concreta e uma justificativa de produto.

## 1.2 Visão do produto TechDir

O TechDir não deve ser modelado apenas como um currículo online, um portal de vagas ou um ATS.

A visão é uma **rede profissional bilateral de oportunidades**:

- Profissionais constroem presença profissional contínua, apresentam competências, experiências, portfólios, disponibilidade e objetivos.
- Empresas mantêm presença, encontram talentos, acompanham profissionais e divulgam oportunidades.
- Recrutadores realizam hunting, seleção, avaliação, relacionamento e intermediação.
- Os relacionamentos profissionais podem continuar mesmo quando não existe vaga ou contratação em andamento.
- O produto começa com foco em profissionais brasileiros de TI, mas deve permitir alcance global.
- O acesso básico à rede, perfis e networking foi concebido como gratuito para profissionais e empresas; a monetização pode ocorrer em serviços especializados de hunting, seleção, recrutamento, executive search, RPO, mapeamento e formação de equipes.

O produto deve permitir que profissionais e organizações mantenham relacionamento ao longo do tempo, sem que a plataforma perca relevância após uma contratação ou o encerramento de uma vaga.

## 1.3 Princípios de engenharia

- **Product-first:** decisões devem priorizar a entrega do TechDir.
- **Modularidade pragmática:** separar responsabilidades quando isso reduzir acoplamento ou facilitar testes; não criar abstrações sem uso concreto.
- **Shared Rust where useful:** compartilhar lógica de domínio, processamento e protocolos quando a integração compensar.
- **Native UX:** interfaces e integrações específicas permanecem idiomáticas em cada plataforma.
- **Backend authority:** autorização, persistência oficial e operações privilegiadas são responsabilidade do backend.
- **Modular monolith:** começar com backend modular, sem microserviços prematuros.
- **Contracts over duplication:** definir contratos claros e evitar múltiplas fontes manuais da mesma API.
- **Security and privacy by design:** minimizar dados, proteger credenciais e incorporar LGPD desde o início.
- **Incremental delivery:** entregar fatias verticais funcionais; não construir todos os módulos planejados antes de lançar.
- **Measured performance:** otimizar com base em benchmarks e profiling, não em suposições.
- **Low ceremony:** documentação, ADRs, agentes e CI devem ajudar a desenvolver, não criar trabalho administrativo desnecessário.

---

# 2. Escopo e prioridades do ecossistema

## 2.1 Aplicações previstas

| Aplicação | Tecnologia principal | Responsabilidade |
|---|---|---|
| Web | Next.js + React + TypeScript | Produto principal acessível pelo navegador, SEO e experiência web |
| Android | Kotlin + Jetpack Compose | Experiência móvel nativa |
| Desktop | Rust + Iced | Aplicação desktop nativa |
| Browser Extension | WXT + React + TypeScript | Integração com navegação e fluxos profissionais no browser |
| API | Rust + Axum | Serviços, regras de aplicação, autenticação e persistência |
| MCP Server | Rust + RMCP | Integração segura com agentes de IA |

A existência dessas aplicações no plano não significa que todas devam receber a mesma prioridade de implementação. O agente deve identificar a sequência de lançamento mais eficiente e entregar primeiro as superfícies que validam as jornadas centrais do produto.

A estrutura deve permitir que uma aplicação seja desenvolvida ou lançada depois sem bloquear o funcionamento das demais.

## 2.2 Prioridade funcional

A ordem exata será refinada com a especificação de produto e as jornadas prioritárias. Como orientação inicial:

1. identidade, conta e autenticação;
2. perfis profissionais;
3. organizações e perfis empresariais;
4. diretório, pesquisa e descoberta;
5. competências, experiências e taxonomia de TI;
6. relacionamentos profissionais;
7. oportunidades e recrutamento;
8. comunicação e chat;
9. notificações;
10. matching e recomendações;
11. recursos avançados de confiança, verificação, analytics e integrações.

Não implementar todos os itens em paralelo. Construir jornadas verticais que atravessem interface, API, domínio e persistência.

## 2.3 Política contra escopo prematuro

Não implementar nesta fase, salvo necessidade comprovada do próprio TechDir:

- framework genérico de diretórios;
- suporte a múltiplas instâncias independentes;
- sistema universal de plugins;
- mecanismo arbitrário de sobrescrita de componentes;
- editor genérico de diretórios;
- taxonomia universal para todos os setores;
- multi-tenancy complexo;
- microsserviços;
- infraestrutura distribuída de grande porte;
- abstrações multiplataforma que não tenham pelo menos um consumidor real;
- crates vazios criados apenas para preencher uma árvore planejada.

---

# 3. Arquitetura geral

O sistema será composto por aplicações cliente, bibliotecas Rust compartilhadas e serviços backend.

```text
┌──────────────────────────────────────────────────────────────────┐
│                       TECHDIR APPLICATIONS                       │
│                                                                  │
│  Web / Next.js     Android / Kotlin     Desktop / Iced           │
│  Browser Extension / WXT                                          │
└───────────────┬──────────────┬───────────────┬───────────────────┘
                │              │               │
                │ WASM         │ UniFFI        │ Rust nativo
                ▼              ▼               ▼
┌──────────────────────────────────────────────────────────────────┐
│                    SHARED RUST CLIENT MODULES                     │
│                                                                  │
│  Domain models · Validation · Use cases · Chat · Sync             │
│  Shared protocol · Local processing · Client-safe logic           │
└──────────────────────────────┬───────────────────────────────────┘
                               │ HTTPS REST / WebSocket
                               ▼
┌──────────────────────────────────────────────────────────────────┐
│                       TECHDIR BACKEND                             │
│                                                                  │
│  Axum API · Application services · Domain modules                 │
│  Authentication · Authorization · Persistence · Jobs              │
│  MCP Server ────────────────────────────────────────────────┐     │
└────────────────────────────────────────────────────────────┼─────┘
                                                             │
                                                             ▼
                                                    SQLite / files /
                                                    external services
```

## 3.1 Separação em três categorias de Rust crates

Nem todo crate Rust será compilado para todas as plataformas. Separar explicitamente:

1. **Client-safe/shared:** regras e modelos que podem ser utilizados por clientes e servidor. Não devem acessar banco de dados, segredos, filesystem irrestrito ou APIs privilegiadas.
2. **Server-only:** persistência, autorização definitiva, integrações privadas, jobs, serviços administrativos e infraestrutura do backend.
3. **Bindings/adapters:** camadas de interoperabilidade e compilação para WASM, UniFFI e integração nativa.

As dependências devem ser direcionais. Um crate client-safe não pode depender acidentalmente de um crate server-only.

## 3.2 Backend como monólito modular

O backend começa como um monólito modular:

- um processo/API principal;
- módulos de domínio separados;
- serviços de aplicação com interfaces explícitas;
- transações e persistência centralizadas;
- eventos internos para integração entre módulos;
- possibilidade de extrair serviços no futuro, se houver necessidade operacional.

Não introduzir microserviços, Kubernetes, Kafka ou múltiplos bancos sem requisitos concretos.

## 3.3 Fronteiras de domínio

Cada módulo deve ser responsável por seus conceitos e regras. Outros módulos devem interagir por APIs de aplicação, tipos compartilhados ou eventos internos, evitando acessar diretamente detalhes internos.

Exemplos:

- `chat` não deve depender de `recruitment`;
- `matching` pode consumir contratos de `professional` e `opportunity`, mas não deve controlar seus repositórios;
- `profile` não deve depender de Next.js, Kotlin, Iced ou SQLite;
- regras de autorização final devem ser executadas no backend;
- adaptadores de plataforma não devem ser importados pelo domínio.

Não criar uma camada de abstração para cada função. Uma fronteira simples e explícita é suficiente enquanto o produto estiver evoluindo.

---

# 4. Estrutura do monorepo TechDir

Estrutura recomendada para o repositório único `techdir.com.br`:

```text
techdir/
├── apps/
│   ├── web/                         # Next.js + TypeScript
│   ├── android/                     # Kotlin + Jetpack Compose
│   ├── desktop/                     # Rust + Iced
│   ├── browser-extension/            # WXT + React + TypeScript
│   ├── api/                         # API Rust/Axum
│   └── mcp-server/                   # Servidor MCP Rust
│
├── crates/
│   ├── foundation/
│   │   ├── identity-core/
│   │   ├── account-core/
│   │   ├── profile-core/
│   │   ├── organization-core/
│   │   ├── authorization-core/
│   │   ├── notification-core/
│   │   ├── media-core/
│   │   ├── privacy-core/
│   │   ├── consent-core/
│   │   └── audit-core/
│   │
│   ├── professional/
│   │   ├── talent-core/
│   │   ├── career-core/
│   │   ├── skills-taxonomy-core/
│   │   ├── availability-core/
│   │   ├── relationship-core/
│   │   ├── endorsement-core/
│   │   ├── community-core/
│   │   └── activity-core/
│   │
│   ├── recruitment/
│   │   ├── opportunity-core/
│   │   ├── application-core/
│   │   ├── matching-core/
│   │   ├── talent-pool-core/
│   │   ├── recruitment-core/
│   │   ├── assessment-core/
│   │   ├── scheduling-core/
│   │   ├── hiring-core/
│   │   └── recruiter-crm-core/
│   │
│   ├── intelligence/
│   │   ├── search-core/
│   │   ├── recommendation-core/
│   │   ├── ranking-core/
│   │   ├── geolocation-core/
│   │   └── analytics-core/
│   │
│   ├── trust/
│   │   ├── trust-core/
│   │   ├── verification-core/
│   │   ├── moderation-core/
│   │   └── fraud-detection-core/
│   │
│   ├── communication/
│   │   ├── chat-core/
│   │   ├── chat-protocol/
│   │   ├── chat-transport/
│   │   ├── chat-storage/
│   │   └── messaging-core/
│   │
│   ├── infrastructure/
│   │   ├── api-client-core/
│   │   ├── websocket-core/
│   │   ├── sync-core/
│   │   ├── offline-core/
│   │   ├── cache-core/
│   │   ├── config-core/
│   │   ├── feature-flags-core/
│   │   ├── i18n-core/
│   │   ├── telemetry-core/
│   │   └── crypto-core/
│   │
│   ├── server/
│   │   ├── application/
│   │   ├── persistence-sqlite/
│   │   ├── auth-adapter/
│   │   ├── jobs/
│   │   └── server-config/
│   │
│   └── bindings/
│       ├── techdir-wasm/
│       ├── techdir-uniffi/
│       ├── chat-wasm/
│       └── chat-uniffi/
│
├── packages/
│   ├── api-client-ts/                 # Cliente TypeScript gerado/encapsulado
│   ├── api-contracts/                 # Artefatos OpenAPI e eventos
│   ├── rust-wasm/                     # Pacotes WASM consumidos pelo Web/Extension
│   ├── design-tokens/                 # Tokens compartilhados/transformados
│   ├── ui-web/                        # Componentes Web compartilhados
│   ├── config-typescript/
│   └── config-eslint/
│
├── assets/
│   ├── branding/
│   ├── logos/
│   ├── avatars/
│   ├── fonts/
│   └── illustrations/
│
├── docs/
│   ├── product/
│   ├── architecture/
│   ├── adr/
│   ├── api/
│   ├── domain/
│   ├── security/
│   ├── privacy/
│   ├── accessibility/
│   ├── localization/
│   ├── development/
│   └── operations/
│
├── infrastructure/
│   ├── docker/
│   ├── deployment/
│   ├── observability/
│   └── environments/
│
├── scripts/
│   ├── bootstrap/
│   ├── codegen/
│   ├── checks/
│   └── release/
│
├── tests/
│   ├── contracts/
│   ├── integration/
│   └── e2e/
│
├── .agents/
│   ├── agents/
│   ├── skills/
│   └── policies/
├── .github/
│   ├── workflows/
│   ├── ISSUE_TEMPLATE/
│   └── pull_request_template.md
│
├── Cargo.toml
├── Cargo.lock
├── rust-toolchain.toml
├── rustfmt.toml
├── clippy.toml
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── turbo.json
├── justfile
├── .editorconfig
├── .gitignore
├── .env.example
├── AGENTS.md
├── CONTRIBUTING.md
├── SECURITY.md
├── CODE_OF_CONDUCT.md
├── THIRD_PARTY_NOTICES.md
├── LICENSE
└── README.md
```

## 4.1 A árvore é uma referência evolutiva, não uma checklist de criação

Não criar dezenas de crates vazios. Criar um módulo quando:

- houver caso de uso real;
- existir uma responsabilidade identificável;
- houver consumidor ou teste que justifique a separação;
- o contrato puder ser descrito com clareza.

É aceitável começar com menos crates e dividir posteriormente quando a complexidade justificar. O agente deve priorizar entregas verticais funcionais em vez de reproduzir a árvore inteira.

## 4.2 Organização de código específico do TechDir

Não existe uma camada de instância genérica. As taxonomias, rótulos, políticas, branding, conteúdo e regras específicas do TechDir pertencem ao próprio produto.

Separar esses elementos em diretórios ou módulos claros quando isso melhorar a manutenção, por exemplo:

- `crates/professional/skills-taxonomy-core` para modelos e regras de taxonomia;
- dados de taxonomia versionados em `assets/` ou `crates/.../data/`;
- tokens de marca em `assets/branding/` e `packages/design-tokens`;
- textos institucionais e legais em `apps/web` ou em uma localização compartilhada apropriada;
- configurações privadas em variáveis de ambiente ou secret manager.

Não criar um contrato universal de configuração para suportar diretórios de outros setores.

---

# 5. Aplicações e tecnologias

## 5.1 Web — Next.js + TypeScript

**Recomendação:** Next.js App Router, React, TypeScript strict, Node.js LTS e pnpm.

Bibliotecas e ferramentas:

| Tecnologia | Uso | Justificativa |
|---|---|---|
| Next.js App Router | Aplicação Web, SSR/streaming e roteamento | Ecossistema React, SEO e renderização híbrida |
| React | UI | Ecossistema amplo |
| TypeScript strict | Tipagem | Reduz erros e melhora contratos |
| Tailwind CSS | Estilização | Composição e consistência |
| shadcn/ui + Radix UI | Componentes acessíveis e customizáveis | Base de componentes sem aprisionar identidade visual |
| Zod | Validação de dados e formulários | Contratos tipados no ecossistema TS |
| TanStack Query | Cache e estado remoto | Usar quando dados remotos complexos justificarem |
| React Hook Form | Formulários | Integração com Zod |
| next-intl | Internacionalização | Mensagens e rotas por locale |
| Vitest | Testes unitários | Testes rápidos |
| Playwright | E2E | Fluxos reais no browser |
| Storybook (opcional) | Catálogo de componentes | Adotar quando o design system crescer |

Princípios:

- Server Components por padrão; Client Components somente quando houver interação ou APIs do browser.
- Não usar Server Actions nem Route Handlers como substitutos do backend Rust. Podem servir como BFF pontual, desde que a responsabilidade esteja documentada.
- O browser nunca recebe segredo de servidor.
- SEO deve ser pensado para perfis públicos e páginas institucionais, respeitando privacidade e preferências de indexação.
- Componentes devem consumir tokens semânticos, não cores de marca hardcoded.
- Não implementar uma arquitetura visual genérica para outros diretórios; criar a experiência adequada ao TechDir.

## 5.2 Android — Kotlin + Jetpack Compose

**Recomendação:** Kotlin, Jetpack Compose, Material 3 e arquitetura por camadas.

Bibliotecas:

| Tecnologia | Uso |
|---|---|
| Jetpack Compose + Material 3 | UI declarativa |
| AndroidX Lifecycle / ViewModel | Estado de tela e ciclo de vida |
| Kotlin Coroutines + Flow | Concorrência e streams |
| Navigation Compose | Navegação |
| Room | Banco local estruturado |
| DataStore | Preferências/configuração local |
| WorkManager | Sincronização e tarefas adiadas |
| Kotlinx Serialization | Serialização |
| Ktor Client ou Retrofit/OkHttp | HTTP; escolher uma stack principal |
| UniFFI | Bindings Kotlin para crates Rust |
| Android Keystore | Proteção de chaves e segredos locais |
| Hilt (opcional) | DI quando o tamanho do app justificar |

A aplicação Android mantém UI, navegação, permissões, notificações e integrações do sistema em Kotlin. Regras compartilháveis são delegadas ao Rust por UniFFI. Não forçar acesso a APIs Android a partir do core Rust.

Room continua útil para armazenamento local específico do Android. O contrato de storage pode ser compartilhado, mas o driver não precisa ser.

## 5.3 Desktop — Rust + Iced

**Recomendação:** Iced, Rust stable e distribuição nativa.

Bibliotecas:

| Tecnologia | Uso |
|---|---|
| Iced | UI desktop |
| Tokio | Runtime assíncrono, se necessário |
| reqwest | HTTP |
| tokio-tungstenite ou alternativa mantida | WebSocket |
| serde | Serialização |
| tracing | Logs estruturados |
| directories | Diretórios de dados por SO |
| keyring | Integração com armazenamento de credenciais do SO |
| cargo-nextest | Testes |
| cargo-dist (avaliar) | Empacotamento e distribuição |

A UI desktop não deve ser confundida com o core de domínio. O app consome crates Rust diretamente. Definir os sistemas operacionais e arquiteturas suportados; validar Iced, dependências nativas, acessibilidade, instaladores, assinatura e atualização automática antes de prometer suporte amplo.

Iced evolui e sua própria documentação o caracteriza como software experimental. Fazer uma prova técnica de UI, acessibilidade, internacionalização, tabelas complexas e distribuição antes de consolidar a decisão.

## 5.4 Browser Extension — WXT + React + TypeScript

Não usar Next.js como runtime da extensão. Next.js é adequado ao site Web; extensões têm entrypoints, background/service worker, content scripts, permissões e manifesto próprios.

Usar:

- WXT para build e desenvolvimento;
- React + TypeScript para popup, options e side panel;
- Vite por meio da integração do WXT;
- Manifest V3 como baseline para Chromium, com compatibilidade de outros browsers validada separadamente;
- Zod para validar mensagens entre contextos;
- Playwright ou testes específicos de extensão para fluxos essenciais.

A extensão pode consumir pacotes TypeScript compartilháveis e o mesmo WASM que o Web, mas não deve importar componentes ou módulos exclusivos do runtime Next.js.

Aplicar menor privilégio: permissões mínimas, host permissions específicas, validação de mensagens, CSP adequada, nenhum segredo embutido e revisão de conteúdo remoto.

## 5.5 API Backend — Rust + Axum + SQLite

Stack recomendada:

| Tecnologia | Uso |
|---|---|
| Tokio | Runtime assíncrono |
| Axum | HTTP REST e WebSocket |
| Tower / tower-http | Middleware, timeout, tracing, CORS e limites |
| SQLx | Acesso assíncrono ao SQLite e migrations |
| SQLite | Persistência inicial |
| Serde | Serialização |
| Utoipa | Geração OpenAPI |
| tracing | Logs e spans |
| thiserror / anyhow | Erros de domínio e contexto de aplicação |
| uuid ou IDs tipados | Identificadores, conforme estratégia de domínio |
| time ou chrono | Data/hora; padronizar UTC |
| argon2 | Hash de senha, se autenticação por senha for adotada |

SQLite e operação:

- SQLite é adequado para iniciar com implantação simples e volume moderado, desde que a topologia seja compatível.
- Não colocar um arquivo SQLite em filesystem de rede compartilhado entre múltiplas instâncias.
- Avaliar WAL, backups consistentes, restauração testada, migrations e limites de concorrência.
- Começar com uma instância backend e armazenamento local persistente bem administrado.
- Encapsular persistência para permitir avaliação futura de PostgreSQL, mas não prometer migração transparente: SQL, concorrência, índices, tipos e transações podem divergir.
- Usar FTS5 inicialmente para busca textual, se suficiente; não introduzir mecanismo externo até existir necessidade de relevância, escala ou recursos que o justifiquem.

## 5.6 MCP Server — Rust

Usar o SDK Rust `rmcp` para implementar o Model Context Protocol.

O MCP Server deve chamar os mesmos serviços de aplicação do backend, não duplicar regras de negócio nem acessar diretamente o banco de maneira paralela.

Organização conceitual:

- tools: operações autorizadas, com schemas claros;
- resources: leitura de informações e documentação permitidas;
- prompts: fluxos guiados, quando agregarem valor;
- autenticação e autorização por usuário/cliente;
- escopos e permissões mínimos;
- validação de entrada e limites de taxa;
- confirmação/approval para operações destrutivas ou de alto impacto;
- logs de auditoria sem registrar segredos ou conteúdo sensível desnecessário.

Transporte:

- `stdio` para integração local com agentes/harnesses;
- Streamable HTTP para acesso remoto, com TLS, autenticação e política de autorização adequada.

Não expor ferramentas administrativas por padrão. O MCP é uma superfície de integração com o mesmo modelo de segurança da API, não um bypass.

## 5.7 Rust WASM e UniFFI

- `wasm-bindgen` e `wasm-pack` para compilar e publicar o core compatível com WebAssembly.
- `serde-wasm-bindgen` quando necessário para conversão de tipos.
- UniFFI para expor APIs Rust a Kotlin/Android.
- Desktop consome os crates nativamente.

Não tentar compilar todo o backend para WASM. O conjunto WASM deve ser pequeno, client-safe e com dependências compatíveis com browser.

A camada de rede deve usar adaptadores por plataforma. Browser WebSocket, Android networking e Tokio no Desktop têm APIs e restrições diferentes. O core deve depender de traits/ports, não de uma implementação de socket específica.

---

# 6. Módulos Rust compartilhados: escopo e limites

A lista abaixo representa o mapa de domínios possíveis do TechDir. Não significa que cada item precise ser um crate independente desde o primeiro dia. Evitar fragmentação excessiva: separar quando houver fronteira de domínio, dependências, ciclo de vida ou necessidade de reutilização claros.

## 6.1 Foundation

- `identity-core`: identidade e modelos de conta.
- `account-core`: ciclo de vida da conta e preferências.
- `profile-core`: perfil público/privado e apresentação.
- `organization-core`: empresas, equipes, membros e estrutura organizacional.
- `authorization-core`: modelos e avaliação de permissões no servidor; decisões finais sempre no backend.
- `notification-core`: preferências, tipos e estado de notificações.
- `media-core`: metadados e regras de mídia; upload/storage efetivo via adaptadores.
- `privacy-core`: visibilidade, privacidade e controles de dados.
- `consent-core`: consentimento e base de autorização para usos de dados.
- `audit-core`: eventos auditáveis e trilhas.

## 6.2 Professional network

- `talent-core`: competências, experiências, certificações, idiomas e portfólio.
- `career-core`: objetivos, histórico e preferências de carreira.
- `skills-taxonomy-core`: taxonomia de habilidades, equivalências e sinônimos de TI.
- `availability-core`: disponibilidade, modalidades e preferências.
- `relationship-core`: conexões, seguidores, empresas acompanhadas e relacionamentos.
- `endorsement-core`: recomendações e referências.
- `community-core`: grupos, comunidades e participação.
- `activity-core`: publicações, atualizações e feed.

## 6.3 Recruitment

- `opportunity-core`: vagas, projetos, contratos e oportunidades.
- `application-core`: candidatura e manifestação de interesse.
- `matching-core`: compatibilidade explicável entre talento e oportunidade.
- `talent-pool-core`: listas e segmentos de talentos.
- `recruitment-core`: processos seletivos, etapas e pipeline.
- `assessment-core`: avaliações e pareceres.
- `scheduling-core`: disponibilidade e agendamento.
- `hiring-core`: proposta, negociação, aceite e contratação.
- `recruiter-crm-core`: relacionamento comercial de recrutadores com empresas e contatos.

Manter claras as fronteiras:
- candidatura é a relação pessoa-oportunidade;
- processo seletivo é o fluxo de seleção e seus responsáveis;
- CRM é o relacionamento comercial entre recrutador, empresa e cliente.

## 6.4 Intelligence

- `search-core`: consultas, filtros e critérios de busca.
- `recommendation-core`: recomendações.
- `ranking-core`: ordenação e relevância.
- `geolocation-core`: localização, distância, regiões e fusos.
- `analytics-core`: métricas e eventos analíticos.

Matching e ranking precisam de critérios explicáveis, monitoramento de vieses e possibilidade de revisão humana. Não usar atributos sensíveis como critérios discriminatórios.

## 6.5 Trust and safety

- `trust-core`: indicadores de confiabilidade e reputação.
- `verification-core`: verificação de pessoas, empresas e credenciais.
- `moderation-core`: denúncias, revisão e moderação.
- `fraud-detection-core`: sinais de fraude, spam e abuso.

## 6.6 Communication

O chat é um bom candidato a módulo compartilhado, mas deve ser implementado quando uma jornada do produto exigir comunicação:

- `chat-core`: estado e regras de conversa;
- `chat-protocol`: DTOs, comandos, eventos e versionamento;
- `chat-transport`: traits/ports para REST, WebSocket e streams;
- `chat-storage`: abstrações para cache local e outbox;
- `messaging-core`: integração de mensagens com o domínio da plataforma.

Componentes lógicos:
- Connection Manager;
- Message Manager;
- Sync Manager;
- Event Manager;
- Authentication/session adapter;
- local outbox e deduplicação.

Comunicação:
- REST para autenticação, lista de conversas, histórico paginado e recuperação;
- WebSocket para eventos em tempo real, presença, digitação, entrega e leitura;
- push para aplicações suspensas/offline;
- escolher um canal primário de envio de mensagens e definir idempotência/deduplicação se houver mais de um;
- IDs de mensagem gerados no cliente ou por estratégia idempotente;
- cursor/sequence para sincronização;
- reconexão com backoff exponencial e jitter;
- não registrar conteúdo de mensagem em logs;
- autorização por conversa no servidor;
- decidir E2EE em ADR próprio, com threat model; não improvisar criptografia.

Armazenamento local é específico por plataforma: IndexedDB no Web/Extension, Room no Android e armazenamento nativo no Desktop. O contrato de storage pode ser compartilhado, mas o driver não precisa ser.

## 6.7 Infrastructure

- `api-client-core`: abstrações de chamadas e erros.
- `websocket-core`: protocolos e ciclo de vida de conexão.
- `sync-core`: cursores, sincronização e conflitos.
- `offline-core`: operações pendentes e comportamento offline.
- `cache-core`: política e abstração de cache.
- `config-core`: configuração validada.
- `feature-flags-core`: ativação controlada.
- `i18n-core`: locale, datas, números e formatos.
- `telemetry-core`: eventos, tracing e métricas.
- `crypto-core`: apenas uso de primitivas e bibliotecas reconhecidas; nunca implementar algoritmos criptográficos próprios.

## 6.8 Regras para decidir se algo deve ser Rust compartilhado

Usar Rust compartilhado quando:

- regras precisam ser idênticas em várias plataformas;
- modelos/protocolos são usados por mais de um cliente;
- existe lógica complexa, sensível ou propensa a divergência;
- existe processamento relevante que possa se beneficiar de Rust;
- o custo de bindings é justificado.

Não usar Rust apenas para maximizar a porcentagem de código Rust. UI, acessibilidade, permissões, lifecycle, push e integrações nativas devem permanecer idiomáticos por plataforma.

---

# 7. Performance e integração multiplataforma

## 7.1 Rust não acelera automaticamente toda a aplicação

O uso de Rust pode melhorar CPU, memória e previsibilidade em operações adequadas, mas não elimina gargalos de rede, banco, renderização, I/O ou arquitetura.

A fronteira entre Rust e TypeScript/Kotlin pode introduzir custos:

- conversão de tipos;
- cópia de dados;
- serialização/desserialização;
- inicialização de WASM ou biblioteca nativa;
- sincronização entre threads;
- gerenciamento de memória entre runtimes.

Projetar chamadas de maior granularidade. Preferir enviar um conjunto de dados e executar um processamento completo no Rust a fazer milhares de chamadas pequenas.

Exemplo preferido:

```text
Aplicação → Rust:
    processar_candidatos(lista, critérios)

Rust:
    validar dados
    calcular pontuações
    classificar resultados
    produzir resposta

Aplicação ← Rust:
    resultado completo
```

Evitar chamadas individuais para cada validação ou operação trivial da interface.

## 7.2 Benchmark obrigatório para módulos críticos

Quando a justificativa de um módulo Rust for performance, medir:

- tempo de execução;
- latência da chamada completa incluindo binding;
- throughput;
- consumo de memória;
- consumo de CPU;
- custo de inicialização;
- custo de conversão e transferência;
- comportamento com diferentes volumes de dados.

Comparar implementações apenas quando houver alternativa real e caso de uso representativo. Não criar uma bateria de benchmarks para cada função simples.

## 7.3 Compartilhar lógica, não necessariamente runtime

Não exigir que todos os clientes utilizem Tokio ou o mesmo mecanismo de rede. O core deve ser independente do runtime sempre que viável. Adaptadores de plataforma executam I/O e conectividade.

## 7.4 Não duplicar autoridade de negócio

Uma validação executada no cliente melhora UX, mas não substitui a validação e autorização no servidor. Operações que envolvem dados privados, permissões, contratação ou alteração persistente devem ser verificadas no backend.

---

# 8. API, contratos e eventos

## 8.1 OpenAPI como contrato HTTP

- API REST documentada em OpenAPI.
- Gerar especificação a partir da API Rust com Utoipa.
- Gerar ou validar clientes TypeScript a partir do OpenAPI.
- Evitar manter schemas HTTP manualmente em dois lugares.
- Versionar alterações incompatíveis e manter política de depreciação.

`packages/api-contracts/` guarda artefatos gerados e/ou contratos publicados; não deve virar uma segunda fonte manual.

## 8.2 WebSocket

Documentar:

- nomes e versões de eventos;
- payloads;
- autenticação da conexão;
- autorização por canal/conversa;
- heartbeats;
- reconexão;
- cursores e sequência;
- deduplicação;
- limites de payload;
- comportamento em desconexão.

Avaliar AsyncAPI para documentação dos eventos. Se a ferramenta escolhida não cobrir bem o protocolo, manter schema versionado e testes de contrato.

## 8.3 Erros e idempotência

Padronizar:

- código de erro estável;
- mensagem segura para o cliente;
- correlation/request ID;
- classificação retryable/non-retryable;
- idempotency key em operações que podem ser repetidas;
- paginação por cursor para listas que mudam frequentemente.

## 8.4 Clientes por plataforma

- Web/Extension: cliente TypeScript gerado ou encapsulado.
- Android: cliente Kotlin gerado ou implementado sobre Ktor/Retrofit com modelos coerentes.
- Desktop: cliente Rust usando contratos e tipos compartilhados quando possível.
- Evitar gerar bindings automáticos para todos os endpoints sem revisar ergonomia e compatibilidade.

---

# 9. Design system, branding e localização

## 9.1 Tokens semânticos

As aplicações não devem consumir diretamente nomes como `techdir-orange-500`. Devem consumir tokens semânticos:

- `color.background`
- `color.surface`
- `color.text.primary`
- `color.text.secondary`
- `color.border`
- `color.action.primary`
- `color.action.primary.foreground`
- `color.status.success`
- `color.status.warning`
- `color.status.danger`
- `typography.body`
- `typography.heading`
- `radius.card`
- `spacing.*`
- `shadow.*`

Os valores pertencem à identidade TechDir; não é necessário criar um sistema genérico de temas para terceiros.

## 9.2 Geração dos tokens

Fonte recomendada:

- arquivos de tokens em `assets/branding/` ou `packages/design-tokens`;
- transformação para CSS variables do Web;
- geração de arquivo Kotlin/Compose para Android;
- geração de constantes/tema para Iced;
- geração de tokens TS para extensão.

Avaliar Style Dictionary para transformar tokens em múltiplos formatos. Não copiar manualmente paletas entre plataformas.

## 9.3 Logos e assets

Cada logo deve ter, conforme necessidade:

- versões clara e escura;
- versão horizontal e compacta;
- símbolo isolado;
- favicon/app icon;
- SVG otimizado;
- versões rasterizadas nos tamanhos exigidos pelas lojas/sistemas.

Fontes devem ter licença compatível com distribuição. Registrar licenças e atribuições em `THIRD_PARTY_NOTICES.md`.

## 9.4 Localização

Começar com `pt-BR`, mantendo arquitetura preparada para `en` se isso fizer parte das prioridades do lançamento. Datas, números, moedas, fusos e textos devem utilizar APIs de localização adequadas. Não espalhar strings de interface pelo código.

---

# 10. Segurança, privacidade e governança

Implementar como requisitos de arquitetura:

- autenticação com sessões seguras, rotação e revogação;
- autorização no backend em cada operação;
- proteção CSRF quando cookies forem usados;
- CORS restritivo;
- rate limiting e proteção contra abuso;
- validação de entrada e limites de payload;
- gestão de segredos fora do Git;
- criptografia em trânsito;
- armazenamento seguro de credenciais no cliente;
- trilhas de auditoria para operações relevantes;
- logs sem tokens, senhas ou conteúdo sensível;
- política de retenção e exclusão;
- exportação e exclusão de dados pessoais;
- consentimento rastreável;
- backup e restauração testados;
- auditoria de dependências e licenças;
- threat modeling para autenticação, mensagens, MCP e upload de arquivos.

LGPD:

- mapear controlador/operador e finalidades;
- definir base legal por finalidade;
- coletar apenas o necessário;
- oferecer transparência e mecanismos de direitos do titular;
- separar perfil público de dados privados;
- registrar consentimentos quando essa for a base aplicável;
- definir retenção e descarte;
- não tornar perfil público sinônimo de consentimento irrestrito para recrutamento.

Matching e ranking:

- utilizar critérios relacionados à oportunidade;
- documentar critérios relevantes;
- evitar atributos sensíveis e proxies discriminatórios;
- permitir revisão humana;
- monitorar resultados e possíveis vieses;
- não apresentar pontuações como verdades absolutas.

---

# 11. Ferramentas de desenvolvimento e qualidade

## 11.1 Toolchain Rust

- `rustup` e toolchain stable fixada em `rust-toolchain.toml`;
- `cargo fmt`;
- `cargo clippy` com warnings relevantes tratados;
- `cargo nextest` para execução de testes;
- `cargo audit` para vulnerabilidades conhecidas;
- `cargo deny` para licenças, advisories e dependências;
- `cargo machete` para dependências não utilizadas;
- `wasm32-unknown-unknown` e ferramentas WASM;
- UniFFI para bindings;
- `cargo llvm-cov` quando cobertura for útil;
- `cargo-dist` somente após definir estratégia de distribuição.

## 11.2 Toolchain JavaScript/TypeScript

- Node.js LTS;
- pnpm com versão fixada em `packageManager`;
- TypeScript strict;
- ESLint ou Biome, escolhendo uma estratégia principal;
- Prettier se ESLint não cobrir formatação;
- Vitest;
- Playwright;
- Turbo para orquestrar tarefas do monorepo;
- Changesets ou release tooling equivalente somente se houver pacotes versionados com releases independentes.

Não introduzir ferramentas redundantes sem justificativa.

## 11.3 Android

- JDK LTS compatível com a versão do Android Gradle Plugin escolhida;
- Android SDK e command-line tools;
- Gradle Wrapper versionado;
- ktlint ou detekt, conforme padrão escolhido;
- testes unitários e instrumentados;
- emuladores e testes em dispositivos reais;
- validação do build UniFFI.

## 11.4 Desktop

- Rust stable;
- testes em Linux, Windows e macOS conforme suporte;
- validação de dependências nativas;
- pipeline de empacotamento;
- assinatura de artefatos quando aplicável.

## 11.5 Qualidade do repositório

- `.editorconfig`;
- `.gitattributes`;
- `.gitignore` por tecnologia;
- lockfiles commitados;
- `.env.example` sem segredos;
- commits convencionais, se adotados;
- pull request template;
- CODEOWNERS quando houver responsáveis;
- política de versionamento;
- `SECURITY.md`;
- `CONTRIBUTING.md`;
- inventário de licenças de terceiros.

---

# 12. Monorepo: Cargo, pnpm e Turbo

O monorepo terá dois sistemas de workspace complementares:

- **Cargo Workspace:** crates Rust.
- **pnpm Workspace:** apps e packages TypeScript.

Turbo pode orquestrar tarefas JS/TS e chamadas a comandos Rust, mas não substitui Cargo.

## 12.1 `Cargo.toml` raiz

Configurar:

- `members` para os crates existentes;
- `resolver = "2"`;
- dependências compartilhadas em `[workspace.dependencies]`;
- `edition` e `rust-version` definidos;
- profiles coerentes;
- lint settings comuns quando suportadas.

Evitar adicionar todos os crates planejados como membros antes de existirem.

## 12.2 `pnpm-workspace.yaml`

Incluir:

- `apps/web`;
- `apps/browser-extension`;
- packages TS.

Android e Desktop não precisam ser incluídos no workspace pnpm, embora o Turbo possa chamar scripts auxiliares se necessário.

## 12.3 Turbo

Definir pipeline para:

- lint;
- typecheck;
- test;
- build;
- codegen.

Declarar dependências entre tarefas e outputs/cache. Não cachear segredos ou artefatos que dependam de credenciais.

## 12.4 Comandos padronizados

Criar `justfile` com comandos previsíveis:

```make
bootstrap:
    # instala/verifica toolchains e dependências

check:
    # checks gerais

check-rust:
    cargo fmt --all -- --check
    cargo clippy --workspace --all-targets -- -D warnings
    cargo test --workspace

check-web:
    pnpm lint
    pnpm typecheck
    pnpm test

build-web:
    pnpm --filter @techdir/web build

build-extension:
    pnpm --filter @techdir/browser-extension build

check-android:
    cd apps/android && ./gradlew test

check-desktop:
    cargo check -p techdir-desktop
```

Os nomes finais devem corresponder aos scripts realmente implementados. Não criar targets que aparentem funcionar mas sejam placeholders silenciosos.

---

# 13. Agentes de IA e instruções do repositório

O projeto deve ser preparado para agentes de codificação locais sem depender de um único fornecedor.

## 13.1 Arquivos de instrução

- `AGENTS.md` na raiz: visão, arquitetura, comandos, regras e limites.
- `apps/<app>/AGENTS.md`: instruções específicas de cada aplicação.
- `crates/<dominio>/AGENTS.md`: regras locais quando necessárias.
- `CLAUDE.md` pode apontar para `AGENTS.md`, sem duplicar conteúdo.
- Outros arquivos específicos de harness devem apontar para a fonte canônica.

Não duplicar instruções extensas em vários arquivos. A fonte principal deve ser `AGENTS.md`.

## 13.2 Agentes recomendados

Criar pacotes de agente (instruções + skills + scripts + recursos), não apenas prompts soltos.

| Agente | Responsabilidade |
|---|---|
| `architect` | Arquitetura, limites entre módulos, ADRs e dependências |
| `rust-engineer` | Crates, domínio, API e qualidade Rust |
| `web-engineer` | Next.js, React, acessibilidade e SEO |
| `android-engineer` | Kotlin, Compose, ciclo de vida e integração UniFFI |
| `desktop-engineer` | Iced, distribuição e integrações desktop |
| `extension-engineer` | WXT, Manifest V3 e segurança da extensão |
| `api-engineer` | Axum, contratos, persistência e segurança |
| `mcp-engineer` | RMCP, tools/resources e autorização |
| `qa-engineer` | Testes unitários, integração, contratos e E2E |
| `security-reviewer` | Threat modeling, dependências, permissões e privacidade |
| `docs-engineer` | Documentação e ADRs |
| `release-engineer` | CI, versionamento, empacotamento e releases |

Não é necessário criar todos os agentes no primeiro dia. Criar os que forem úteis ao fluxo real.

## 13.3 Skills recomendadas

- monorepo-workspaces;
- rust-workspace-architecture;
- rust-domain-driven-design;
- rust-async-and-error-handling;
- wasm-bindgen;
- uniffi-kotlin;
- axum-api;
- sqlx-sqlite;
- openapi-contracts;
- mcp-rmcp;
- nextjs-app-router;
- react-accessibility;
- kotlin-compose;
- iced-desktop;
- wxt-browser-extension;
- design-tokens;
- chat-protocol-and-sync;
- privacy-lgpd;
- secure-file-upload;
- testing-strategy;
- adr-authoring;
- dependency-and-license-audit.

Cada skill deve conter, na medida necessária:

- quando usar;
- escopo;
- passos;
- comandos;
- exemplos;
- critérios de conclusão;
- limitações;
- fontes oficiais consultadas;
- testes ou scripts auxiliares, quando aplicável.

Não produzir documentação extensa de skills que não tenham uso imediato.

## 13.4 Governança dos agentes

- Agentes não podem alterar suas próprias políticas, permissões ou instruções sem autorização humana explícita.
- Alterações arquiteturais relevantes exigem ADR curto.
- Agentes devem executar os checks relacionados ao escopo alterado.
- Não declarar testes aprovados sem executar os comandos.
- Não introduzir dependências sem explicar a necessidade.
- Não acessar produção nem executar migrações destrutivas sem autorização.
- Revisões de segurança devem ser independentes da implementação sempre que possível.

Se for adotado o requisito de registrar prompts de IA integralmente em `AGENTS.log`, implementar como mecanismo independente do agente e do harness. Antes de ativar, definir política de retenção, proteção de segredos, dados pessoais e acesso aos logs. Não registrar inadvertidamente tokens, senhas ou dados sensíveis. Esse mecanismo não deve bloquear o bootstrap nem o primeiro lançamento sem uma decisão explícita de prioridade.

## 13.5 Evitar burocracia de agentes

- Não exigir ADR para decisões locais e reversíveis.
- Não exigir revisão de arquitetura para cada alteração de UI.
- Não criar agente especializado sem tarefa recorrente que o justifique.
- Não manter documentos duplicados entre agentes e skills.
- Preferir instruções curtas, executáveis e próximas do código.
- Fazer agentes verificarem somente os módulos afetados, além dos checks obrigatórios do CI.

---

# 14. CI/CD e automação

GitHub Actions recomendado inicialmente.

Workflows separados ou jobs independentes para:

- Rust checks;
- Web checks/build;
- Extension checks/build;
- Android checks;
- Desktop checks por OS;
- security/dependency audit;
- release por aplicação.

Princípios:

- `permissions` mínimos;
- pin de actions por SHA quando a política exigir;
- cache de Cargo e pnpm;
- path filters para evitar builds desnecessários, sem omitir testes de contratos compartilhados;
- lockfiles;
- builds reproduzíveis;
- artefatos e logs sem segredos;
- ambientes separados para staging/production;
- aprovação para deploy de produção;
- migrations executadas como etapa controlada.

No primeiro estágio, CI deve comprovar que as aplicações prioritárias compilam e que o Rust compartilhado é realmente consumido pelos clientes que o utilizam.

Não é necessário automatizar release de plataformas que ainda não estão prontas para lançamento.

---

# 15. Estratégia de testes

## 15.1 Rust

- unit tests por crate;
- integration tests para serviços;
- property-based tests para invariantes complexas, quando apropriado;
- contract tests para DTOs/eventos;
- testes de compilação por target (native, WASM, Android);
- testes de migrations e persistência;
- testes de concorrência e idempotência para chat/sync.

## 15.2 Web e extensão

- unit/component tests;
- testes de acessibilidade;
- Playwright E2E;
- teste de SEO/renderização;
- testes de permissões e mensagens da extensão.

## 15.3 Android e Desktop

- testes de domínio compartilhado;
- testes de integração com bindings;
- testes de UI;
- testes de ciclo de vida, offline e reconexão;
- testes em diferentes resoluções e densidades;
- teste de instalação/atualização.

## 15.4 Testes de contrato

- OpenAPI validado;
- clientes gerados sem drift;
- compatibilidade de eventos WebSocket;
- schemas de mensagens e configuração;
- testes de integração que confirmem a compatibilidade entre cada cliente e o backend.

## 15.5 Pirâmide de testes pragmática

A maior parte das regras de domínio deve ser coberta por testes rápidos no Rust. Testes de integração validam persistência e serviços. E2E deve cobrir jornadas críticas, não reproduzir todos os cenários unitários.

Não exigir testes E2E de toda combinação de tela, dispositivo e navegador antes de um primeiro lançamento controlado. Priorizar risco e impacto.

---

# 16. Estratégia de desenvolvimento e lançamento

O desenvolvimento deve ser incremental, orientado a jornadas e evidências. As etapas abaixo são uma sequência sugerida, não uma obrigação de concluir toda a arquitetura antes de lançar.

## Etapa 0 — Inspeção e plano de execução

- inspecionar o repositório existente, branches, remotes e estado do Git;
- ler especificações de produto e documentos existentes;
- identificar aplicações já iniciadas e trabalho que deve ser preservado;
- verificar toolchains instaladas;
- mapear lacunas e dependências;
- propor um plano de implementação curto, com entregas verificáveis.

Não substituir arquivos ou recomeçar módulos sem comparar o estado existente.

## Etapa 1 — Bootstrap mínimo do monorepo

- configurar Cargo workspace;
- configurar pnpm workspace;
- configurar toolchains e lockfiles;
- criar ou ajustar `AGENTS.md`;
- configurar comandos de verificação;
- criar CI básica;
- garantir que as aplicações prioritárias tenham estrutura executável;
- estabelecer padrões de logs, erros e configuração.

Não criar toda a árvore planejada nem agentes para módulos ainda inexistentes.

## Etapa 2 — Prova de integração Rust

Selecionar uma regra pequena, real e necessária ao TechDir, por exemplo validação de perfil ou normalização de competências:

1. implementar o crate Rust;
2. adicionar testes nativos;
3. consumir no Desktop nativamente;
4. compilar para WASM e consumir no Web ou extensão;
5. expor via UniFFI e consumir no Android quando a integração Android estiver no escopo imediato;
6. medir o custo de integração e validar ergonomia.

A prova deve ser suficiente para validar toolchains, tipos, erros, serialização e bindings. Não criar uma camada universal de bindings.

## Etapa 3 — Primeira jornada vertical de produto

Escolher uma jornada essencial, por exemplo:

- visitante descobre o diretório;
- profissional cria conta;
- profissional monta perfil;
- perfil é validado e persistido;
- perfil aparece na pesquisa conforme as regras de privacidade.

Entregar interface, API, domínio, banco, testes e observabilidade necessários para a jornada funcionar de ponta a ponta.

## Etapa 4 — Organizações e descoberta

- cadastro e perfil de empresas;
- diretório e pesquisa;
- filtros;
- competências e taxonomia de TI;
- relacionamento profissional-empresa;
- controles de visibilidade e privacidade.

## Etapa 5 — Oportunidades e recrutamento

- publicação de oportunidades;
- manifestação de interesse/candidatura;
- pipeline de seleção;
- talent pools;
- matching inicial explicável;
- ferramentas para recrutadores.

## Etapa 6 — Comunicação e retenção

- chat e protocolo;
- REST + WebSocket;
- sincronização;
- notificações;
- experiência offline necessária;
- histórico e controles de privacidade.

## Etapa 7 — Aplicações adicionais

Expandir para Android, Desktop e extensão conforme prioridades de produto e evidências de uso. O núcleo Rust deve ser compartilhado onde efetivamente reduzir duplicação e divergência. Não atrasar o lançamento da aplicação principal esperando que todas as plataformas estejam completas.

## Etapa 8 — Preparação para produção

- segurança e privacidade;
- LGPD;
- backup e restauração;
- monitoramento e alertas;
- staging;
- teste de carga nos fluxos críticos;
- SEO e acessibilidade;
- suporte e recuperação;
- checklist de lançamento;
- deploy progressivo.

## 16.1 Critério de priorização

Para cada funcionalidade, avaliar:

1. impacto na jornada central do TechDir;
2. necessidade para lançamento;
3. risco técnico ou de segurança;
4. custo de implementação;
5. dependências;
6. possibilidade de entregar uma versão menor e validável.

Não implementar módulos apenas porque aparecem na arquitetura-alvo.

---

# 17. Extração futura do `develop-your-directory` — observação estratégica

**Esta seção é uma orientação futura, não uma tarefa do bootstrap atual.** Nenhum agente deve iniciar a criação do `develop-your-directory`, preparar um segundo repositório ou generalizar módulos apenas por causa desta seção.

Se houver demanda real de outros criadores interessados em diretórios profissionais para seus setores, será possível avaliar a extração de partes do TechDir para um framework independente.

A extração pode ser conduzida por agentes de IA em etapas controladas:

1. **Auditoria do produto:** mapear módulos, dependências, regras específicas de TI e funcionalidades candidatas à reutilização.
2. **Classificação:** separar componentes genéricos, específicos do TechDir, configuráveis e adaptadores de plataforma.
3. **Seleção orientada por demanda:** escolher apenas os componentes necessários ao primeiro caso de uso externo.
4. **Extração progressiva:** mover bibliotecas e contratos compartilháveis para pacotes/crates independentes, preservando comportamento e histórico sempre que viável.
5. **Testes de equivalência:** garantir que o TechDir continue funcionando e que a extração não altere suas jornadas.
6. **Segundo diretório piloto:** usar outro segmento profissional real para verificar se as abstrações são de fato reutilizáveis.
7. **Produto independente:** somente então criar o repositório `develop-your-directory`, documentação, mecanismos de configuração e processo de distribuição.

Os agentes podem auxiliar na análise de dependências, identificação de acoplamento, refatoração, geração de testes, documentação e criação dos novos pacotes. A decisão sobre o que é realmente genérico, quais contratos devem ser estáveis e quando publicar o framework deve permanecer sob revisão humana.

## 17.1 Preparação mínima desde agora, sem burocracia

Para não dificultar uma extração futura, adotar apenas práticas que também beneficiam o desenvolvimento imediato do TechDir:

- manter módulos de domínio com responsabilidades claras;
- evitar dependência do domínio em UI, framework web ou banco de dados;
- separar código client-safe de código server-only;
- manter contratos de API e eventos documentados;
- testar regras de domínio independentemente da interface;
- registrar decisões arquiteturais relevantes e difíceis de reverter;
- manter dados e taxonomias do TechDir identificáveis como específicos do produto;
- evitar duplicação desnecessária de regras entre clientes;
- manter dependências direcionais e simples.

**Não fazer agora:**

- criar `directory-instance/`;
- criar configuração genérica de diretórios;
- desenhar API universal de plugins;
- implementar sistema de overrides;
- manter upstream/fork;
- publicar crates para terceiros;
- construir documentação de customização de framework;
- exigir que cada módulo seja genérico;
- criar ADR para toda decisão pequena;
- manter compatibilidade com produtos hipotéticos.

A melhor preparação para uma extração futura é um TechDir bem modularizado, testado e funcional — não um framework antecipado.

---

# 18. Decisões arquiteturais e ADRs

Criar ADRs curtos somente para decisões relevantes, duradouras ou difíceis de reverter. Não transformar cada escolha de implementação em documento.

ADRs iniciais sugeridos:

1. `ADR-001`: monorepo Cargo + pnpm + Turbo.
2. `ADR-002`: separação entre crates client-safe e server-only.
3. `ADR-003`: estratégia WASM e UniFFI.
4. `ADR-004`: API REST, WebSocket e versionamento de eventos.
5. `ADR-005`: SQLite, topologia e plano de backup.
6. `ADR-006`: autenticação, sessão e autorização.
7. `ADR-007`: MCP e modelo de permissões.
8. `ADR-008`: design tokens e geração multiplataforma.
9. `ADR-009`: chat, sincronização e idempotência.
10. `ADR-010`: privacidade, consentimento, retenção e auditoria.
11. `ADR-011`: plataformas e sistemas operacionais suportados.

Cada ADR deve conter contexto, decisão, alternativas consideradas, consequências, riscos e status. ADR pode ser curto; não precisa virar relatório.

---

# 19. Critérios de aceitação do bootstrap

O bootstrap inicial será considerado concluído quando os itens aplicáveis ao estágio atual estiverem comprovados.

## 19.1 Repositório e toolchain

- [ ] Cargo workspace compila.
- [ ] pnpm workspace instala e executa checks.
- [ ] Toolchains estão fixadas/documentadas.
- [ ] Lockfiles estão versionados.
- [ ] Comandos de desenvolvimento e verificação estão documentados.
- [ ] `AGENTS.md` explica arquitetura e regras essenciais.
- [ ] CI executa os checks existentes sem placeholders silenciosos.

## 19.2 Aplicações

- [ ] Web Next.js compila.
- [ ] Android compila quando estiver no escopo do bootstrap.
- [ ] Desktop Iced compila no ambiente alvo.
- [ ] Browser Extension WXT gera pacote Manifest V3.
- [ ] API Axum inicia e responde health check.
- [ ] MCP Server inicia e responde handshake no transporte selecionado.

Não marcar aplicações ainda não priorizadas como concluídas apenas por existir um diretório vazio.

## 19.3 Rust compartilhado

- [ ] Existe pelo menos um crate client-safe com caso de uso real.
- [ ] O crate tem testes nativos.
- [ ] A integração WASM é validada para o consumidor Web/Extension escolhido.
- [ ] A integração UniFFI é validada quando Android consumir o módulo.
- [ ] Desktop consome o crate nativamente.
- [ ] Dependências server-only não vazam para o core cliente.
- [ ] Erros e conversões de tipos têm comportamento documentado.

## 19.4 Backend e contratos

- [ ] SQLite inicializa por migrations.
- [ ] Backup e restauração têm procedimento documentado e teste básico.
- [ ] OpenAPI é gerado e validado.
- [ ] Clientes não mantêm contratos incompatíveis duplicados.
- [ ] Eventos WebSocket são versionados e testados.
- [ ] Autorização é aplicada no backend.

## 19.5 Segurança e lançamento

- [ ] Nenhum segredo foi adicionado ao Git.
- [ ] `.env.example` contém apenas nomes e exemplos não sensíveis.
- [ ] Logs não expõem tokens, senhas ou conteúdo sensível.
- [ ] Fluxos de privacidade e consentimento estão definidos.
- [ ] LGPD foi considerada nos fluxos de coleta e exposição de dados.
- [ ] Staging e produção estão separados.
- [ ] Deploy de produção exige autorização apropriada.
- [ ] Jornadas prioritárias possuem testes de integração/E2E adequados.

---

# 20. Pontos que não devem ser decididos por suposição

O agente deve registrar como pendências e pedir decisão somente quando a resposta for necessária para a tarefa atual:

- sistemas operacionais e arquiteturas definitivos para Desktop;
- browsers e versões suportados pela extensão;
- hospedagem e topologia de produção;
- autenticação inicial (senha, OAuth/OIDC, passkeys ou combinação);
- provedor de e-mail e push;
- armazenamento de arquivos e imagens;
- política de E2EE para chat;
- política de perfil público e indexação por mecanismos de busca;
- modelo definitivo de matching e explicabilidade;
- requisitos de integração com ATS/HRIS externos;
- limites de retenção e exportação de dados;
- política de monetização e quais recursos são pagos;
- sequência de lançamento das aplicações.

Não bloquear o desenvolvimento por decisões que não afetem a fatia vertical em andamento. Quando uma decisão puder ser adiada sem gerar retrabalho relevante, registrá-la como pendência.

---

# 21. Referências técnicas oficiais

As versões de bibliotecas devem ser verificadas no momento da implementação. Fixar versões compatíveis e atualizar de forma controlada; não copiar números de versão deste documento como requisito permanente.

- Next.js App Router: https://nextjs.org/docs/app
- pnpm Workspaces: https://pnpm.io/workspaces
- Turborepo: https://turbo.build/repo/docs
- WXT: https://wxt.dev/
- Rust: https://www.rust-lang.org/learn
- Cargo Workspaces: https://doc.rust-lang.org/book/ch14-03-cargo-workspaces.html
- Axum: https://docs.rs/axum/latest/axum/
- SQLx: https://docs.rs/sqlx/latest/sqlx/
- SQLite: https://www.sqlite.org/docs.html
- UniFFI: https://mozilla.github.io/uniffi-rs/
- wasm-bindgen: https://rustwasm.github.io/wasm-bindgen/
- Iced: https://iced.rs/
- Jetpack Compose: https://developer.android.com/compose
- Android architecture: https://developer.android.com/topic/architecture
- RMCP, SDK Rust para MCP: https://rust.sdk.modelcontextprotocol.io/
- OpenAPI: https://www.openapis.org/
- Utoipa: https://docs.rs/utoipa/latest/utoipa/
- Playwright: https://playwright.dev/docs/intro
- Vitest: https://vitest.dev/guide/
- Style Dictionary: https://styledictionary.com/

---

# 22. Instrução final ao agente de codificação

Trate este documento como **plano de arquitetura e bootstrap do TechDir**, não como autorização para implementar todo o produto de uma só vez.

Primeiro inspecione o repositório `techdir.com.br`, branches, remotes, arquivos, dependências, instruções e estado atual. Leia as especificações de produto e preserve o trabalho existente. Em seguida, proponha um plano de execução curto e implemente o bootstrap em incrementos verificáveis.

**Não criar nem preparar o repositório `develop-your-directory` nesta fase.** Não implementar framework genérico, sistema de instâncias ou extensibilidade universal.

Prioridades:

1. compreender o estado real do repositório e preservar o trabalho existente;
2. estabelecer o monorepo Cargo + pnpm;
3. fazer as aplicações prioritárias compilarem com toolchains reproduzíveis;
4. provar o compartilhamento real de um módulo Rust entre plataformas;
5. entregar jornadas completas do TechDir;
6. estabelecer API, contratos, segurança e persistência;
7. preparar testes, CI, agentes e documentação na medida necessária;
8. lançar e evoluir o TechDir com base no uso real.

Não marcar um item como concluído sem evidência executável. Não preencher o repositório com crates, agentes ou workflows vazios apenas para reproduzir a árvore ideal. Não criar tarefas de generalização para atender a produtos hipotéticos. Quando houver dúvida que altere arquitetura, registrar uma decisão curta e apresentar alternativas antes de fixá-la.

**Resultado esperado:** um único repositório `techdir.com.br`, contendo o ecossistema TechDir completo, com aplicações multiplataforma, módulos Rust compartilhados onde fizer sentido, backend modular e uma base técnica sustentável. O foco é entregar valor aos profissionais, empresas e recrutadores o mais rápido possível. A eventual criação do `develop-your-directory` será uma iniciativa futura, motivada por demanda real e conduzida a partir de componentes comprovadamente reutilizáveis do TechDir.
