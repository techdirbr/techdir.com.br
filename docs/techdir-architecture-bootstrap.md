Gostei da sua sugestão.  Gere uma nova versão do artefato anterior, "develop-your-directory-techdir-architecture-bootstrap.md", removendo a ideia da implementação inicial do 'develop-your-directory', apenas deixando a implementação do 'techdir.com.br' como um todo, apenas focando no ecossistema das aplicações com módulos em Rust usados em comum. Deixe apenas uma observação quanto ao processo de criação no futuro do 'develop-your-directory' e como poderia ser feito usando agentes de IA. Mencione no artefato suas sugestões para já adotar uma estratégia de desenvolvimento que possa facilitar a extração do 'develop-your-directory' no futuro, mas sem criar problemas no desenvolvimento e prejudicar o trabalho do 'techdir.com.br' com tarefas burocráticas. O foco agora é lançar TechDir o mais rápido. Se houver demanda, aí iremos nos preocupar em criar o 'develop-your-directory'. Gere o novo artefato com nome 'techdir-architecture-bootstrap.md', mudando a estratégia de desenvolvimento, mas mantendo a estrutura do monorepo conforme sugeriu antes. Vamos concentrar o desenvolvimento no TechDir, mantendo a qualidade arquitetural necessária para uma futura extração, mas eliminando o trabalho de construir e manter dois produtos simultaneamente.

------------------------------------------------------------------------

# TechDir --- Architecture Bootstrap

## Plano de arquitetura, estrutura do monorepo e bootstrap do ecossistema multiplataforma

**Versão:** 2.0\
**Data:** 14 de dezembro de 2026\
**Estratégia:** TechDir First --- produto antes da plataforma\
**Repositório-alvo:** `techdir.com.br`

------------------------------------------------------------------------

# 1. Objetivo e direção estratégica

Este documento orienta um agente de codificação local a preparar e
evoluir o ecossistema completo do **TechDir** em um único repositório,
com aplicações Web, Android, Desktop e extensão de navegador, backend,
servidor MCP e módulos compartilhados em Rust.

A prioridade é **lançar o TechDir o mais rápido possível, sem sacrificar
a qualidade técnica necessária para evoluir o produto**. Não construir
agora um framework genérico, template, produto white-label ou segundo
repositório chamado `develop-your-directory`.

O desenvolvimento deve concentrar-se exclusivamente nas necessidades
reais do TechDir. O projeto pode manter fronteiras de domínio, contratos
e separação de responsabilidades que facilitem uma eventual extração
futura, mas essa preocupação não deve gerar camadas de configuração,
abstrações, mecanismos de plugins, compatibilidade genérica ou
documentação burocrática sem necessidade presente.

## 1.1 Estratégia TechDir First

1.  Desenvolver todo o ecossistema TechDir em um único monorepo.
2.  Implementar funcionalidades orientadas às jornadas reais de
    profissionais, empresas e recrutadores.
3.  Compartilhar em Rust as regras de domínio, processamento e
    protocolos que realmente se beneficiem de uso multiplataforma.
4.  Manter as interfaces e integrações específicas idiomáticas em cada
    plataforma.
5.  Começar com um backend modular, sem microserviços prematuros.
6.  Lançar uma versão utilizável do produto e validar o comportamento
    com usuários reais.
7.  Priorizar continuamente as funcionalidades necessárias ao produto e
    à operação.
8.  Somente se houver demanda concreta por outros diretórios
    especializados, avaliar a extração de componentes para criar
    `develop-your-directory`.

## 1.2 Visão do produto TechDir

O TechDir não deve ser modelado apenas como currículo online, portal de
vagas ou ATS. Sua visão é uma **rede profissional bilateral de
oportunidades**:

-   Profissionais constroem presença profissional contínua, apresentam
    competências, experiências, certificações, portfólios,
    disponibilidade e objetivos.
-   Empresas mantêm presença, encontram talentos, acompanham
    profissionais e divulgam oportunidades.
-   Recrutadores realizam hunting, seleção, avaliação, relacionamento e
    intermediação.
-   Os relacionamentos profissionais podem continuar mesmo quando não
    existe vaga ou contratação em andamento.
-   O produto começa com foco em profissionais brasileiros de TI, mas
    deve permitir alcance global.
-   A experiência deve favorecer relações duradouras entre profissionais
    e empresas, e não somente interações pontuais durante um processo
    seletivo.
-   O acesso básico à rede, perfis e networking foi concebido como
    gratuito para profissionais e empresas; a monetização poderá ocorrer
    em serviços especializados de hunting, seleção, recrutamento,
    executive search, RPO, mapeamento e formação de equipes.

Esses são requisitos do TechDir, não parâmetros de um produto genérico.
A taxonomia, os campos, as políticas e as jornadas devem refletir o
segmento e as decisões de produto efetivamente adotadas.

## 1.3 Princípios de engenharia

-   **Produto primeiro:** decisões devem favorecer a entrega de valor ao
    TechDir.
-   **Modularidade pragmática:** separar domínios e responsabilidades
    sem criar crates, serviços ou camadas vazias.
-   **Rust como núcleo compartilhado:** utilizar crates Rust para lógica
    que precise ser consistente entre plataformas ou que se beneficie de
    processamento eficiente.
-   **Interfaces nativas:** Next.js/TypeScript para Web, Kotlin/Compose
    para Android, Iced/Rust para Desktop e WXT/TypeScript para extensão.
-   **Backend como autoridade:** autenticação, autorização definitiva,
    dados protegidos, integridade transacional e operações privilegiadas
    são responsabilidade do servidor.
-   **Monólito modular inicialmente:** não introduzir microserviços
    antes de existir necessidade operacional comprovada.
-   **Contratos explícitos:** APIs HTTP, eventos WebSocket e interfaces
    entre módulos devem ser documentados e testados.
-   **Segurança e privacidade desde o início:** minimização de dados,
    consentimento, auditoria, proteção de credenciais e conformidade com
    LGPD.
-   **Entrega incremental:** cada etapa deve produzir uma aplicação
    executável ou uma capacidade demonstrável.
-   **Sem generalização prematura:** não implementar mecanismos
    universais de diretório, white-label, plugins, temas configuráveis
    ou multi-tenancy apenas para um possível produto futuro.

------------------------------------------------------------------------

# 2. Escopo e limites do trabalho atual

## 2.1 O que será construído agora

O único produto deste plano é o TechDir, composto por:

-   Aplicação Web.
-   Aplicação Android.
-   Aplicação Desktop.
-   Extensão de navegador.
-   API/backend.
-   Servidor MCP para integração com agentes.
-   Bibliotecas Rust compartilhadas.
-   Contratos de API e eventos.
-   Design system e identidade visual TechDir.
-   Infraestrutura, testes, CI/CD, documentação e ferramentas de
    desenvolvimento.

## 2.2 O que não será construído agora

Não implementar nesta fase:

-   Repositório `develop-your-directory`.
-   Framework ou template genérico para terceiros.
-   Sistema white-label.
-   Instâncias genéricas ou diretório de demonstração.
-   Pacote universal de configuração de diretório.
-   Sistema de personalização de qualquer componente por override.
-   Marketplace de extensões.
-   Multi-tenancy para hospedar diversos diretórios em uma instalação.
-   Mecanismos de sincronização entre repositórios upstream e forks.
-   Compatibilidade retroativa para consumidores externos inexistentes.
-   Abstrações cuja única justificativa seja facilitar a venda futura de
    um framework.

Esses itens não devem aparecer como tarefas de bootstrap ou critérios
para considerar o TechDir pronto.

## 2.3 Regra para decisões arquiteturais

Uma decisão deve ser implementada agora quando for necessária para:

1.  atender a um requisito ou jornada do TechDir;
2.  manter segurança, integridade ou qualidade operacional;
3.  permitir compartilhamento efetivo entre aplicações atuais;
4.  evitar acoplamento que torne uma mudança normal excessivamente
    arriscada.

Uma decisão não deve ser implementada agora apenas porque talvez seja
útil para um futuro produto genérico.

------------------------------------------------------------------------

# 3. Arquitetura geral

O ecossistema terá três partes principais: aplicações clientes, núcleo
Rust compartilhado e backend.

``` text
┌────────────────────────────────────────────────────────────────────┐
│                       APLICAÇÕES TECHDIR                           │
│                                                                    │
│  Web / Next.js       Android / Kotlin       Desktop / Iced         │
│  Browser Extension / WXT                                            │
└───────────────┬──────────────┬────────────────┬───────────────────┘
                │              │                │
                │ WASM         │ UniFFI         │ Rust nativo
                ▼              ▼                ▼
┌────────────────────────────────────────────────────────────────────┐
│                    RUST SHARED CLIENT SDK                          │
│                                                                    │
│  Domain models · Use cases · Validation · Chat · Sync              │
│  Matching · Ranking · Protocols · Offline behavior                 │
└──────────────────────────────┬─────────────────────────────────────┘
                               │ HTTPS REST / WebSocket
                               ▼
┌────────────────────────────────────────────────────────────────────┐
│                       TECHDIR BACKEND                              │
│                                                                    │
│  Rust / Axum · Application services · Domain modules               │
│  Authentication · Authorization · Persistence · Jobs               │
│  MCP Server ───────────────┐                                       │
└───────────────────────────┼────────────────────────────────────────┘
                            │
                            ▼
                   SQLite / file storage /
                   external providers
```

O backend e os clientes podem compartilhar crates de domínio e contratos
quando isso for útil, mas não precisam compartilhar todas as camadas. A
lógica executada no cliente oferece consistência e resposta rápida; o
servidor continua sendo a autoridade sobre permissões, dados privados e
operações oficiais.

## 3.1 Categorias de crates Rust

Não presumir que todo crate pode ser compilado em todas as plataformas.

1.  **Client-safe/shared:** regras e modelos que podem ser usados no
    cliente e no servidor. Não devem depender de banco de dados,
    segredos, filesystem irrestrito ou APIs privilegiadas.
2.  **Server-only:** persistência, autorização definitiva, integrações
    privadas, jobs, operações administrativas e infraestrutura do
    backend.
3.  **Bindings/adapters:** integração com WASM, UniFFI e APIs
    específicas de plataforma.

As fronteiras devem ser verificadas por dependências e builds de target.
Evitar que uma dependência server-only entre acidentalmente em um crate
client-safe.

## 3.2 Modular monolith

O backend começa como monólito modular:

-   um processo/API principal;
-   módulos de domínio separados;
-   serviços de aplicação com interfaces explícitas;
-   transações e persistência centralizadas;
-   eventos internos para integração entre módulos;
-   possibilidade de extrair serviços no futuro, se houver necessidade
    operacional.

Não introduzir microserviços, Kubernetes, Kafka ou múltiplos bancos sem
requisitos concretos.

------------------------------------------------------------------------

# 4. Estrutura do monorepo TechDir

A estrutura abaixo é uma arquitetura-alvo progressiva. Não criar todos
os diretórios, crates e manifests vazios no primeiro commit. Criar cada
módulo quando houver um caso de uso vertical que justifique seu
contrato, testes e dependências.

``` text
techdir/
├── apps/
│   ├── web/                         # Next.js + TypeScript
│   ├── android/                     # Kotlin + Jetpack Compose
│   ├── desktop/                     # Rust + Iced
│   ├── browser-extension/           # WXT + React + TypeScript
│   ├── api/                         # Rust + Axum
│   └── mcp-server/                  # Rust + RMCP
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
│   ├── api-client-ts/
│   ├── api-contracts/
│   ├── design-tokens/
│   ├── ui-web/
│   ├── config-typescript/
│   └── config-eslint/
│
├── branding/
│   ├── logos/
│   ├── avatars/
│   ├── fonts/
│   └── brand-guidelines.md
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

## 4.1 Estrutura como orientação, não burocracia

-   Não criar dezenas de crates vazios.
-   Não criar um módulo separado para cada entidade ou arquivo.
-   Não criar camadas de abstração sem consumidor real.
-   Agrupar funcionalidades relacionadas enquanto isso mantiver coesão.
-   Separar um crate quando houver fronteira de domínio clara,
    reutilização real, necessidade de compilação por target,
    dependências diferentes ou ciclo de evolução independente.
-   Revisar a estrutura conforme o produto evolui; a árvore não é um
    contrato imutável.

## 4.2 Organização do domínio TechDir

A taxonomia de TI, os campos de perfil, as jornadas e as regras de
recrutamento devem ser implementados como domínio do TechDir. Não criar
um sistema universal de taxonomias ou campos configuráveis para setores
arbitrários nesta fase.

------------------------------------------------------------------------

# 5. Aplicações e tecnologias

## 5.1 Web --- Next.js + TypeScript

**Recomendação:** Next.js App Router, React, TypeScript em modo strict,
Node.js LTS e pnpm.

  -----------------------------------------------------------------------
  Tecnologia              Uso                     Justificativa
  ----------------------- ----------------------- -----------------------
  Next.js App Router      Aplicação Web,          Ecossistema React, SEO
                          SSR/streaming e         e renderização híbrida
                          roteamento              

  React                   UI                      Ecossistema amplo

  TypeScript strict       Tipagem                 Reduz erros e melhora
                                                  contratos

  Tailwind CSS            Estilização             Composição consistente

  shadcn/ui + Radix UI    Componentes acessíveis  Base sem aprisionar a
                          e customizáveis         identidade visual

  Zod                     Validação de dados e    Contratos tipados no
                          formulários             ecossistema TS

  TanStack Query          Cache e estado remoto   Usar para dados remotos
                                                  complexos

  React Hook Form         Formulários             Integração com Zod

  next-intl               Internacionalização     Rotas e mensagens por
                                                  locale

  Vitest                  Testes unitários        Testes rápidos

  Playwright              E2E                     Fluxos reais no browser

  Storybook (opcional)    Catálogo de componentes Adotar quando o design
                                                  system crescer
  -----------------------------------------------------------------------

Princípios:

-   Server Components por padrão; Client Components somente quando
    houver interação ou APIs do browser.
-   Não usar Server Actions nem Route Handlers como substitutos do
    backend Rust. Podem servir como BFF pontual, desde que a
    responsabilidade esteja documentada.
-   O browser nunca recebe segredo de servidor.
-   SEO deve ser pensado para perfis públicos e páginas institucionais,
    respeitando privacidade e preferências de indexação.
-   Componentes devem consumir tokens semânticos do design system, sem
    cores de marca hardcoded em cada componente.

## 5.2 Android --- Kotlin + Jetpack Compose

**Recomendação:** Kotlin, Jetpack Compose, Material 3 e arquitetura por
camadas.

  Tecnologia                       Uso
  -------------------------------- ---------------------------------------
  Jetpack Compose + Material 3     UI declarativa
  AndroidX Lifecycle / ViewModel   Estado de tela e ciclo de vida
  Kotlin Coroutines + Flow         Concorrência e streams
  Navigation Compose               Navegação
  Room                             Banco local estruturado
  DataStore                        Preferências/configuração local
  WorkManager                      Sincronização e tarefas adiadas
  Kotlinx Serialization            Serialização
  Ktor Client ou Retrofit/OkHttp   HTTP; escolher uma stack principal
  UniFFI                           Bindings Kotlin para crates Rust
  Android Keystore                 Proteção de chaves e segredos locais
  Hilt (opcional)                  DI quando o tamanho do app justificar

A aplicação Android mantém UI, navegação, permissões, notificações e
integrações do sistema em Kotlin. Regras compartilháveis são delegadas
ao Rust por UniFFI. Não forçar acesso a APIs Android a partir do core
Rust.

Room continua útil para armazenamento local específico do Android. O
contrato de storage pode ser compartilhado, mas o driver não precisa
ser.

## 5.3 Desktop --- Rust + Iced

**Recomendação:** Iced, Rust stable e distribuição nativa.

  Tecnologia                                 Uso
  ------------------------------------------ ---------------------------------------------------
  Iced                                       UI desktop
  Tokio                                      Runtime assíncrono, se necessário
  reqwest                                    HTTP
  tokio-tungstenite ou alternativa mantida   WebSocket
  serde                                      Serialização
  tracing                                    Logs estruturados
  directories                                Diretórios de dados por SO
  keyring                                    Integração com armazenamento de credenciais do SO
  cargo-nextest                              Testes
  cargo-dist (avaliar)                       Empacotamento e distribuição

A UI desktop não deve ser confundida com o core de domínio. O app
consome crates Rust diretamente. Definir os sistemas operacionais e
arquiteturas suportados; validar Iced, dependências nativas,
acessibilidade, internacionalização, instaladores, assinatura e
atualização automática antes de prometer suporte amplo.

Iced evolui e sua documentação o caracteriza como software experimental.
Fazer uma prova técnica de UI, acessibilidade, internacionalização,
tabelas complexas e distribuição antes de consolidar a decisão.

## 5.4 Browser Extension --- WXT + React + TypeScript

**Recomendação:** WXT, React, TypeScript e Vite. Não usar Next.js como
runtime da extensão: extensões têm entrypoints, background/service
worker, content scripts, manifesto e permissões próprios.

-   WXT para build e desenvolvimento.
-   React + TypeScript para popup, options e side panel.
-   Manifest V3 como baseline para Chromium; validar compatibilidade de
    outros browsers separadamente.
-   Zod para validar mensagens entre contextos.
-   Playwright ou testes específicos de extensão para fluxos essenciais.

A extensão pode consumir pacotes TypeScript compartilháveis e o mesmo
WASM que o Web, mas não deve importar componentes ou módulos exclusivos
do runtime Next.js.

Aplicar menor privilégio: permissões mínimas, host permissions
específicas, validação de mensagens, CSP adequada, nenhum segredo
embutido e revisão de conteúdo remoto.

## 5.5 API Backend --- Rust + Axum + SQLite

  Tecnologia            Uso
  --------------------- ------------------------------------------------------
  Tokio                 Runtime assíncrono
  Axum                  HTTP REST e WebSocket
  Tower / tower-http    Middleware, timeout, tracing, CORS e limites
  SQLx                  Acesso assíncrono ao SQLite e migrations
  SQLite                Persistência inicial
  Serde                 Serialização
  Utoipa                Geração OpenAPI
  tracing               Logs e spans
  thiserror / anyhow    Erros de domínio e contexto de aplicação
  UUID ou IDs tipados   Identificadores, conforme estratégia
  time ou chrono        Data/hora; padronizar UTC
  argon2                Hash de senha, se autenticação por senha for adotada

**SQLite e operação:**

-   SQLite é adequado para iniciar com implantação simples e volume
    moderado, desde que a topologia seja compatível.
-   Não colocar um arquivo SQLite em filesystem de rede compartilhado
    entre múltiplas instâncias.
-   Avaliar WAL, backups consistentes, restauração testada, migrations e
    limites de concorrência.
-   Começar com uma instância backend e armazenamento local persistente
    bem administrado.
-   Encapsular persistência para permitir avaliação futura de
    PostgreSQL, mas não prometer migração transparente: SQL,
    concorrência, índices, tipos e transações podem divergir.
-   Usar FTS5 inicialmente para busca textual, se suficiente; não
    introduzir mecanismo externo até existir necessidade comprovada.

## 5.6 MCP Server --- Rust

Usar o SDK Rust `rmcp` para implementar o Model Context Protocol.

O MCP Server deve chamar os mesmos serviços de aplicação do backend, não
duplicar regras de negócio nem acessar diretamente o banco de maneira
paralela.

Organização conceitual:

-   tools: operações autorizadas, com schemas claros;
-   resources: leitura de informações e documentação permitidas;
-   prompts: fluxos guiados, quando agregarem valor;
-   autenticação e autorização por usuário/cliente;
-   escopos e permissões mínimos;
-   validação de entrada e limites de taxa;
-   confirmação/approval para operações destrutivas ou de alto impacto;
-   logs de auditoria sem registrar segredos ou conteúdo sensível
    desnecessário.

Transporte: - `stdio` para integração local com agentes/harnesses; -
Streamable HTTP para acesso remoto, com TLS, autenticação e autorização
adequada.

Não expor ferramentas administrativas por padrão. MCP é uma superfície
de integração com o mesmo modelo de segurança da API, não um bypass.

## 5.7 Rust WASM e UniFFI

-   `wasm-bindgen` e `wasm-pack` para compilar e publicar o core
    compatível com WebAssembly.
-   `serde-wasm-bindgen` quando necessário para conversão de tipos.
-   UniFFI para expor APIs Rust a Kotlin/Android.
-   Desktop consome os crates nativamente.

Não tentar compilar todo o backend para WASM. O conjunto WASM deve ser
pequeno, client-safe e usar dependências compatíveis com browser.

A camada de rede deve usar adaptadores por plataforma. Browser
WebSocket, Android networking e Tokio no Desktop têm APIs e restrições
diferentes. O core deve depender de traits/ports, não de implementação
de socket específica.

------------------------------------------------------------------------

# 6. Módulos Rust compartilhados

A lista representa um mapa de domínios possíveis a desenvolver
progressivamente. Não significa que cada item precise ser crate
independente desde o primeiro dia. Evitar fragmentação excessiva:
separar quando houver fronteira de domínio, dependências, ciclo de vida
ou necessidade de reutilização claros.

## 6.1 Foundation

-   `identity-core`: identidade e modelos de conta.
-   `account-core`: ciclo de vida da conta e preferências.
-   `profile-core`: perfil público/privado e apresentação.
-   `organization-core`: empresas, equipes, membros e estrutura
    organizacional.
-   `authorization-core`: modelos e avaliação de permissões no servidor;
    decisões finais sempre no backend.
-   `notification-core`: preferências, tipos e estado de notificações.
-   `media-core`: metadados e regras de mídia; upload/storage efetivo
    via adaptadores.
-   `privacy-core`: visibilidade, privacidade e controles de dados.
-   `consent-core`: consentimento e base de autorização para usos de
    dados.
-   `audit-core`: eventos auditáveis e trilhas.

## 6.2 Professional network

-   `talent-core`: competências, experiências, certificações, idiomas e
    portfólio.
-   `career-core`: objetivos, histórico e preferências de carreira.
-   `skills-taxonomy-core`: taxonomia de habilidades de TI,
    equivalências e sinônimos.
-   `availability-core`: disponibilidade, modalidades e preferências.
-   `relationship-core`: conexões, seguidores, empresas acompanhadas e
    relacionamentos.
-   `endorsement-core`: recomendações e referências.
-   `community-core`: grupos, comunidades e participação.
-   `activity-core`: publicações, atualizações e feed.

## 6.3 Recruitment

-   `opportunity-core`: vagas, projetos, contratos e oportunidades.
-   `application-core`: candidatura e manifestação de interesse.
-   `matching-core`: compatibilidade explicável entre talento e
    oportunidade.
-   `talent-pool-core`: listas e segmentos de talentos.
-   `recruitment-core`: processos seletivos, etapas e pipeline.
-   `assessment-core`: avaliações e pareceres.
-   `scheduling-core`: disponibilidade e agendamento.
-   `hiring-core`: proposta, negociação, aceite e contratação.
-   `recruiter-crm-core`: relacionamento comercial de recrutadores com
    empresas e contatos.

Manter claras as fronteiras: - candidatura é a relação
pessoa-oportunidade; - processo seletivo é o fluxo de seleção e seus
responsáveis; - CRM é o relacionamento comercial entre recrutador,
empresa e cliente.

## 6.4 Intelligence

-   `search-core`: consultas, filtros e critérios de busca.
-   `recommendation-core`: recomendações.
-   `ranking-core`: ordenação e relevância.
-   `geolocation-core`: localização, distância, regiões e fusos.
-   `analytics-core`: métricas e eventos analíticos.

Matching e ranking precisam de critérios explicáveis, monitoramento de
vieses e possibilidade de revisão humana. Não usar atributos sensíveis
como critérios discriminatórios.

## 6.5 Trust and safety

-   `trust-core`: indicadores de confiabilidade e reputação.
-   `verification-core`: verificação de pessoas, empresas e credenciais.
-   `moderation-core`: denúncias, revisão e moderação.
-   `fraud-detection-core`: sinais de fraude, spam e abuso.

## 6.6 Communication

O chat é um bom módulo vertical para provar o compartilhamento
multiplataforma:

-   `chat-core`: estado e regras de conversa;
-   `chat-protocol`: DTOs, comandos, eventos e versionamento;
-   `chat-transport`: traits/ports para REST, WebSocket e streams;
-   `chat-storage`: abstrações para cache local e outbox;
-   `messaging-core`: integração de mensagens com o domínio da
    plataforma.

Componentes lógicos: - Connection Manager; - Message Manager; - Sync
Manager; - Event Manager; - Authentication/session adapter; - local
outbox e deduplicação.

Comunicação: - REST para autenticação, lista de conversas, histórico
paginado e recuperação; - WebSocket para eventos em tempo real,
presença, digitação, entrega e leitura; - push para aplicações
suspensas/offline; - escolher um canal primário de envio de mensagens e
definir idempotência/deduplicação se houver mais de um; - IDs de
mensagem gerados no cliente ou por estratégia idempotente; -
cursor/sequence para sincronização; - reconexão com backoff exponencial
e jitter; - não registrar conteúdo de mensagem em logs; - autorização
por conversa no servidor; - decidir E2EE em ADR próprio, com threat
model; não improvisar criptografia.

Armazenamento local é específico por plataforma: IndexedDB no
Web/Extension, Room no Android e armazenamento nativo no Desktop. O
contrato de storage pode ser compartilhado, mas o driver não precisa
ser.

## 6.7 Infrastructure

-   `api-client-core`: abstrações de chamadas e erros.
-   `websocket-core`: protocolos e ciclo de vida de conexão.
-   `sync-core`: cursores, sincronização e conflitos.
-   `offline-core`: operações pendentes e comportamento offline.
-   `cache-core`: política e abstração de cache.
-   `config-core`: configuração validada do próprio TechDir, sem sistema
    universal de instâncias.
-   `feature-flags-core`: ativação controlada de funcionalidades do
    TechDir.
-   `i18n-core`: locale, datas, números e formatos.
-   `telemetry-core`: eventos, tracing e métricas.
-   `crypto-core`: apenas uso de primitivas e bibliotecas reconhecidas;
    nunca implementar algoritmos criptográficos próprios.

## 6.8 Regras para decidir se algo deve ser Rust compartilhado

Usar Rust compartilhado quando: - regras precisam ser idênticas em
várias plataformas; - modelos/protocolos são usados por mais de um
cliente; - existe lógica complexa, sensível ou propensa a divergência; -
o custo de bindings é justificado; - processamento local ou eficiência
de memória/CPU importa.

Não usar Rust apenas para maximizar a porcentagem de código Rust. UI,
acessibilidade, permissões, lifecycle, push e integrações nativas devem
permanecer idiomáticos por plataforma.

------------------------------------------------------------------------

# 7. Estratégia de integração e performance do Rust

## 7.1 Evitar chamadas FFI excessivamente pequenas

A fronteira entre TypeScript/WASM ou Kotlin/UniFFI e Rust tem custos de
conversão, alocação, cópia de dados e chamada. Projetar operações de
granularidade adequada.

Preferir: - uma chamada que recebe uma lista e executa um processamento
completo; - tipos compactos e contratos estáveis; - evitar serializar
repetidamente estruturas grandes; - manter dados em Rust durante etapas
sequenciais de processamento quando possível; - inicializar módulos WASM
de forma controlada e evitar bloqueio da thread principal.

Evitar: - milhares de chamadas FFI para operações triviais; - conversões
repetidas dos mesmos objetos; - passar grandes volumes de dados entre
runtimes sem necessidade; - executar trabalho pesado na thread de UI.

## 7.2 Medir antes de otimizar

Criar benchmarks comparativos para módulos críticos, por exemplo
matching, ranking, busca local, normalização e processamento de chat.

Medir: - latência por operação; - throughput; - memória; - CPU; - tempo
de inicialização; - custo de transferência e conversão; - comportamento
com volumes representativos.

Não presumir que Rust/WASM será sempre mais rápido que TypeScript
otimizado ou que a latência da aplicação depende principalmente do
código local. Rede, banco, renderização e serviços externos podem ser
gargalos maiores.

------------------------------------------------------------------------

# 8. API, contratos e eventos

## 8.1 OpenAPI como contrato HTTP

-   API REST documentada em OpenAPI.
-   Gerar especificação a partir da API Rust com Utoipa.
-   Gerar ou validar clientes TypeScript a partir do OpenAPI.
-   Evitar manter schemas HTTP manualmente em dois lugares.
-   Versionar alterações incompatíveis e manter política de depreciação.

`packages/api-contracts/` guarda artefatos gerados e/ou contratos
publicados; não deve virar uma segunda fonte manual.

## 8.2 WebSocket

Documentar: - nomes e versões de eventos; - payloads; - autenticação da
conexão; - autorização por canal/conversa; - heartbeats; - reconexão; -
cursores e sequência; - deduplicação; - limites de payload; -
comportamento em desconexão.

Avaliar AsyncAPI para documentação dos eventos. Se a ferramenta
escolhida não cobrir bem o protocolo, manter schema versionado e testes
de contrato.

## 8.3 Erros e idempotência

Padronizar: - código de erro estável; - mensagem segura para o
cliente; - correlation/request ID; - classificação
retryable/non-retryable; - idempotency key em operações que podem ser
repetidas; - paginação por cursor para listas que mudam frequentemente.

## 8.4 Clientes

-   Web/Extension: cliente TypeScript gerado ou encapsulado.
-   Android: cliente Kotlin gerado ou implementado sobre Ktor/Retrofit
    com modelos coerentes.
-   Desktop: cliente Rust usando contratos e tipos compartilhados quando
    possível.
-   Evitar gerar bindings automáticos para todos os endpoints sem
    revisar ergonomia e compatibilidade.

------------------------------------------------------------------------

# 9. Design system e identidade visual TechDir

## 9.1 Tokens semânticos

As aplicações devem consumir tokens semânticos:

-   `color.background`
-   `color.surface`
-   `color.text.primary`
-   `color.text.secondary`
-   `color.border`
-   `color.action.primary`
-   `color.action.primary.foreground`
-   `color.status.success`
-   `color.status.warning`
-   `color.status.danger`
-   `typography.body`
-   `typography.heading`
-   `radius.card`
-   `spacing.*`
-   `shadow.*`

Os tokens definem significados; os valores refletem a identidade visual
do TechDir. Não é necessário construir um sistema genérico de temas para
terceiros.

## 9.2 Geração dos tokens

Fonte recomendada: - JSON/TS de tokens em `packages/design-tokens` ou
`branding/`; - transformação para CSS variables do Web; - geração de
arquivo Kotlin/Compose para Android; - geração de constantes/tema para
Iced; - geração de tokens TS para extensão.

Avaliar Style Dictionary para transformar tokens em múltiplos formatos.
Não copiar manualmente paletas entre plataformas.

## 9.3 Logos, assets e fontes

Manter assets oficiais do TechDir em `branding/` ou nos locais exigidos
por cada plataforma, com fonte canônica identificada. Gerar variantes
para: - versão clara e escura; - versão horizontal e compacta, se
necessária; - símbolo isolado; - favicon/app icon; - SVG otimizado; -
rasterizações nos tamanhos exigidos pelas lojas/sistemas.

Fontes devem ter licença compatível com distribuição. Registrar licenças
e atribuições em `THIRD_PARTY_NOTICES.md`.

------------------------------------------------------------------------

# 10. Segurança, privacidade e governança

Implementar como requisitos de arquitetura:

-   autenticação com sessões seguras, rotação e revogação;
-   autorização no backend em cada operação;
-   proteção CSRF quando cookies forem usados;
-   CORS restritivo;
-   rate limiting e proteção contra abuso;
-   validação de entrada e limites de payload;
-   gestão de segredos fora do Git;
-   criptografia em trânsito;
-   armazenamento seguro de credenciais no cliente;
-   trilhas de auditoria para operações relevantes;
-   logs sem tokens, senhas ou conteúdo sensível;
-   política de retenção e exclusão;
-   exportação e exclusão de dados pessoais;
-   consentimento rastreável;
-   backup e restauração testados;
-   auditoria de dependências e licenças;
-   threat modeling para autenticação, mensagens, MCP e upload de
    arquivos.

LGPD: - mapear controlador/operador e finalidades; - definir base legal
por finalidade; - coletar apenas o necessário; - oferecer transparência
e mecanismos de direitos do titular; - separar perfil público de dados
privados; - registrar consentimentos quando essa for a base aplicável; -
definir retenção e descarte; - não tornar o perfil público sinônimo de
consentimento irrestrito para recrutamento.

------------------------------------------------------------------------

# 11. Ferramentas de desenvolvimento e qualidade

## 11.1 Toolchain Rust

-   `rustup` e toolchain stable fixada em `rust-toolchain.toml`;
-   `cargo fmt`;
-   `cargo clippy` com warnings relevantes tratados;
-   `cargo nextest` para execução de testes;
-   `cargo audit` para vulnerabilidades conhecidas;
-   `cargo deny` para licenças, advisories e dependências;
-   `cargo machete` para dependências não utilizadas;
-   `wasm32-unknown-unknown` e ferramentas WASM;
-   UniFFI para bindings;
-   `cargo llvm-cov` quando cobertura for útil;
-   `cargo-dist` somente após definir estratégia de distribuição.

## 11.2 Toolchain JavaScript/TypeScript

-   Node.js LTS;
-   pnpm com versão fixada em `packageManager`;
-   TypeScript strict;
-   ESLint (ou Biome, escolher uma estratégia principal);
-   Prettier se ESLint não cobrir formatação;
-   Vitest;
-   Playwright;
-   Turbo para orquestrar tarefas JS/TS;
-   Changesets ou release tooling equivalente apenas se houver pacotes
    versionados com ciclo independente.

Não introduzir ferramentas redundantes sem justificativa.

## 11.3 Android

-   JDK LTS compatível com a versão do Android Gradle Plugin escolhida;
-   Android SDK e command-line tools;
-   Gradle Wrapper versionado;
-   ktlint ou detekt, conforme padrão escolhido;
-   testes unitários e instrumentados;
-   emuladores e testes em dispositivos reais;
-   validação do build UniFFI.

## 11.4 Desktop

-   Rust stable;
-   testes em Linux, Windows e macOS conforme suporte;
-   validação de dependências nativas;
-   pipeline de empacotamento;
-   assinatura de artefatos quando aplicável.

## 11.5 Qualidade de repositório

-   `.editorconfig`;
-   `.gitattributes`;
-   `.gitignore` por tecnologia;
-   lockfiles commitados;
-   `.env.example` sem segredos;
-   commits convencionais, se adotados;
-   pull request template;
-   CODEOWNERS quando houver responsáveis;
-   política de versionamento;
-   `SECURITY.md`;
-   `CONTRIBUTING.md`;
-   inventário de licenças de terceiros.

------------------------------------------------------------------------

# 12. Monorepo: Cargo, pnpm e Turbo

O monorepo terá dois sistemas de workspace complementares:

-   **Cargo Workspace:** crates Rust.
-   **pnpm Workspace:** apps e packages TypeScript.

Turbo pode orquestrar tarefas JS/TS e chamadas a comandos Rust, mas não
substitui Cargo.

## 12.1 `Cargo.toml` raiz

Configurar: - `members` para os crates existentes; - `resolver = "2"`; -
dependências compartilhadas em `[workspace.dependencies]`; - `edition` e
`rust-version` definidos; - profiles coerentes; - lint settings comuns
quando suportadas.

Evitar adicionar todos os crates planejados como membros antes de
existirem.

## 12.2 `pnpm-workspace.yaml`

Incluir: - `apps/web`; - `apps/browser-extension`; - packages TypeScript
existentes.

Android e Desktop não precisam ser incluídos no workspace pnpm, embora o
Turbo possa chamar scripts auxiliares se necessário.

## 12.3 Turbo

Definir pipeline para: - lint; - typecheck; - test; - build; - codegen.

Declarar dependências entre tarefas e outputs/cache. Não cachear
segredos ou artefatos que dependam de credenciais.

## 12.4 Comandos padronizados

Criar `justfile` com comandos previsíveis:

``` make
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

Os nomes finais devem corresponder aos scripts realmente implementados.
Não criar targets que aparentem funcionar mas sejam placeholders
silenciosos.

------------------------------------------------------------------------

# 13. Agentes de IA e instruções do repositório

O projeto deve ser preparado para agentes de codificação locais sem
depender de um único fornecedor.

## 13.1 Arquivos de instrução

-   `AGENTS.md` na raiz: visão, arquitetura, comandos, regras e limites.
-   `apps/<app>/AGENTS.md`: instruções específicas de cada aplicação.
-   `crates/<dominio>/AGENTS.md`: regras locais de domínio quando
    necessário.
-   `docs/adr/`: decisões arquiteturais formais.
-   `CLAUDE.md` pode apontar para `AGENTS.md`, sem duplicar conteúdo.
-   Outros arquivos específicos de harness devem apontar para a fonte
    canônica.

Não duplicar instruções extensas em vários arquivos. A fonte principal
deve ser `AGENTS.md`.

## 13.2 Agentes recomendados

Criar pacotes de agente (instruções + skills + scripts + recursos), não
apenas prompts soltos.

  -----------------------------------------------------------------------
  Agente                              Responsabilidade
  ----------------------------------- -----------------------------------
  `architect`                         Arquitetura, limites entre módulos,
                                      ADRs e dependências

  `rust-engineer`                     Crates, domínio, API e qualidade
                                      Rust

  `web-engineer`                      Next.js, React, acessibilidade e
                                      SEO

  `android-engineer`                  Kotlin, Compose, ciclo de vida e
                                      integração UniFFI

  `desktop-engineer`                  Iced, distribuição e integrações
                                      desktop

  `extension-engineer`                WXT, Manifest V3 e segurança da
                                      extensão

  `api-engineer`                      Axum, contratos, persistência e
                                      segurança

  `mcp-engineer`                      RMCP, tools/resources e autorização

  `qa-engineer`                       Testes unitários, integração,
                                      contratos e E2E

  `security-reviewer`                 Threat modeling, dependências,
                                      permissões e privacidade

  `docs-engineer`                     Documentação, guias e ADRs

  `release-engineer`                  CI, versionamento, empacotamento e
                                      releases
  -----------------------------------------------------------------------

## 13.3 Skills recomendadas

-   monorepo-workspaces;
-   rust-workspace-architecture;
-   rust-domain-driven-design;
-   rust-async-and-error-handling;
-   wasm-bindgen;
-   uniffi-kotlin;
-   axum-api;
-   sqlx-sqlite;
-   openapi-contracts;
-   mcp-rmcp;
-   nextjs-app-router;
-   react-accessibility;
-   kotlin-compose;
-   iced-desktop;
-   wxt-browser-extension;
-   design-tokens;
-   chat-protocol-and-sync;
-   privacy-lgpd;
-   secure-file-upload;
-   testing-strategy;
-   adr-authoring;
-   dependency-and-license-audit.

Cada skill deve conter: - quando usar; - escopo; - passos; - comandos; -
exemplos; - critérios de conclusão; - limitações; - fontes oficiais
consultadas; - testes ou scripts auxiliares, quando aplicável.

Não criar skills sem necessidade imediata. Priorizar as que ajudam o
agente a executar tarefas recorrentes do TechDir.

## 13.4 Governança dos agentes

-   Agentes não podem alterar suas próprias políticas, permissões ou
    instruções sem autorização humana explícita.
-   Alterações arquiteturais relevantes exigem ADR curto.
-   Agentes devem executar os checks relacionados ao escopo alterado.
-   Não declarar testes aprovados sem executar os comandos.
-   Não introduzir dependências sem explicar a necessidade.
-   Não acessar produção nem executar migrações destrutivas sem
    autorização.
-   Revisões de segurança devem ser independentes da implementação
    sempre que possível.

Se for adotado o requisito de registrar prompts de IA integralmente em
`AGENTS.log`, implementar como mecanismo independente do agente e do
harness. Antes de ativar, definir política de retenção, proteção de
segredos, dados pessoais e acesso aos logs. Não registrar
inadvertidamente tokens, senhas ou dados sensíveis.

------------------------------------------------------------------------

# 14. CI/CD e automação

GitHub Actions é recomendado inicialmente.

Workflows separados: - Rust checks; - Web checks/build; - Extension
checks/build; - Android checks; - Desktop checks por OS; -
security/dependency audit; - release por aplicação.

Princípios: - `permissions` mínimos; - pin de actions por SHA quando a
política exigir; - cache de Cargo e pnpm; - path filters para evitar
builds desnecessários, sem omitir testes de contratos compartilhados; -
lockfiles; - builds reproduzíveis; - artefatos e logs sem segredos; -
ambientes separados para staging/production; - aprovação para deploy de
produção; - migrations executadas como etapa controlada.

A CI deve comprovar que cada app compila e que o Rust compartilhado é
realmente consumido pelas plataformas. Evitar pipelines excessivamente
complexos antes de existirem builds e releases estáveis.

------------------------------------------------------------------------

# 15. Estratégia de testes

## 15.1 Rust

-   unit tests por crate;
-   integration tests para serviços;
-   property-based tests para invariantes complexas, quando apropriado;
-   contract tests para DTOs/eventos;
-   testes de compilação por target (native, WASM, Android);
-   testes de migrations e persistência;
-   testes de concorrência e idempotência para chat/sync.

## 15.2 Web e extensão

-   unit/component tests;
-   testes de acessibilidade;
-   Playwright E2E;
-   teste de SEO/renderização;
-   testes de permissões e mensagens da extensão.

## 15.3 Android e Desktop

-   testes de domínio compartilhado;
-   testes de integração com bindings;
-   testes de UI;
-   testes de ciclo de vida, offline e reconexão;
-   testes em diferentes resoluções e densidades;
-   teste de instalação/atualização.

## 15.4 Testes de contrato

-   OpenAPI validado;
-   clientes gerados sem drift;
-   compatibilidade de eventos WebSocket;
-   schemas dos dados de configuração do TechDir validados;
-   integração real dos crates compartilhados nos consumidores.

## 15.5 Estratégia pragmática de cobertura

A cobertura não deve virar objetivo isolado. Priorizar testes de: -
regras de negócio críticas; - permissões e privacidade; - fluxos de
cadastro e autenticação; - perfil profissional e organização; - busca,
matching e candidatura; - chat, sincronização e idempotência; -
operações de persistência e migrações.

------------------------------------------------------------------------

# 16. Estratégia de desenvolvimento e lançamento

A sequência deve minimizar o tempo até uma versão utilizável. Não é
necessário completar todas as aplicações ou módulos antes de lançar um
primeiro produto Web funcional. O roadmap deve ser refinado com base nas
prioridades de produto e nas jornadas essenciais.

## Etapa 1 --- Inspeção e bootstrap do monorepo

-   inspecionar repositório, branches, remotes, arquivos e dependências
    existentes;
-   preservar o trabalho já realizado;
-   configurar Cargo e pnpm workspaces;
-   fixar toolchains;
-   criar ou ajustar `AGENTS.md`, documentação e ADRs essenciais;
-   configurar CI básica;
-   criar apps mínimos que compilem;
-   configurar comandos de desenvolvimento e checks.

**Resultado:** ambiente reproduzível e estrutura de trabalho funcional.

## Etapa 2 --- Prova de compartilhamento Rust

Escolher uma funcionalidade pequena e real, como validação/modelagem de
perfil:

1.  crate Rust client-safe;
2.  testes Rust nativos;
3.  binding WASM consumido pelo Web;
4.  binding WASM consumido pela extensão, se já estiver no escopo;
5.  binding UniFFI consumido pelo Android;
6.  consumo nativo pelo Desktop.

O objetivo é descobrir cedo limitações de tipos, async, erros,
serialização, toolchain e distribuição. Não expandir todos os módulos
antes de comprovar a integração.

## Etapa 3 --- Caminho vertical de produto

Implementar uma jornada real de ponta a ponta, com prioridade definida
pelo produto. Uma sequência inicial possível:

-   cadastro/autenticação;
-   criação e edição de perfil profissional;
-   taxonomia inicial de competências de TI;
-   perfil público com controles de privacidade;
-   cadastro de empresa;
-   pesquisa e descoberta de profissionais;
-   publicação de oportunidade;
-   manifestação de interesse/candidatura;
-   relacionamento entre profissional e empresa.

A ordem final deve respeitar a especificação funcional e os critérios de
aceitação do TechDir.

## Etapa 4 --- API e persistência

-   Axum com health endpoint;
-   SQLx + SQLite;
-   migrations;
-   autenticação e autorização iniciais;
-   OpenAPI;
-   cliente TypeScript;
-   testes de integração;
-   logs estruturados e observabilidade mínima.

## Etapa 5 --- Experiência Web e lançamento inicial

-   concluir as jornadas prioritárias no Web;
-   SEO e páginas públicas;
-   acessibilidade;
-   onboarding;
-   conteúdo institucional;
-   e-mail e notificações essenciais;
-   staging;
-   revisão de segurança e LGPD;
-   monitoramento, backup e restauração;
-   lançamento controlado.

O objetivo é não condicionar o primeiro lançamento à conclusão de
Desktop, extensão, MCP avançado ou todos os módulos previstos.

## Etapa 6 --- Expansão multiplataforma

-   Android com jornadas prioritárias;
-   extensão de navegador com casos de uso claros;
-   Desktop se houver justificativa de produto;
-   chat e sincronização multiplataforma;
-   notificações push;
-   MCP para operações de agente autorizadas.

A priorização deve ser baseada na demanda e no valor para os usuários,
sem abandonar a direção multiplataforma do ecossistema.

## Etapa 7 --- Evolução contínua

-   matching e ranking explicáveis;
-   talent pools;
-   CRM de recrutadores;
-   avaliações e agendamento;
-   comunidades e atividades;
-   integrações ATS/HRIS;
-   analytics;
-   melhorias de performance e escala.

Não implementar módulos apenas porque aparecem na árvore arquitetural.

------------------------------------------------------------------------

# 17. Extração futura do `develop-your-directory` (fora do escopo atual)

Esta seção é apenas uma orientação futura. **Não constitui tarefa do
bootstrap, requisito de lançamento, dependência arquitetural ou trabalho
a executar agora.**

Se houver demanda real de outros criadores por diretórios profissionais
especializados, o TechDir poderá servir como primeira implementação
comprovada para extrair um framework chamado `develop-your-directory`.

A extração poderá ser realizada progressivamente com apoio de agentes de
IA, sem exigir que o desenvolvimento atual mantenha dois produtos.

## 17.1 Condições para considerar a extração

Avaliar a criação do framework somente quando houver sinais concretos,
por exemplo: - outro criador ou organização interessado em construir um
diretório especializado; - repetição de necessidades semelhantes entre
projetos; - componentes do TechDir estáveis e com limites claros; -
demanda que justifique manutenção, documentação e suporte de um produto
separado.

Não extrair um framework apenas porque o código parece reutilizável.

## 17.2 Como os agentes de IA poderiam executar o trabalho

1.  **Auditoria do TechDir:** mapear módulos, dependências, contratos,
    testes e regras específicas do segmento de TI.
2.  **Classificação:** separar funcionalidades potencialmente comuns,
    funcionalidades próprias do TechDir, integrações e configurações.
3.  **Proposta arquitetural:** apresentar fronteiras de extração,
    dependências e impactos, com aprovação humana antes de alterações
    estruturais extensas.
4.  **Extração incremental:** mover componentes selecionados para
    crates/pacotes independentes, preservando APIs e comportamento.
5.  **Generalização seletiva:** substituir valores específicos de TI por
    contratos configuráveis somente quando um segundo caso de uso
    demonstrar a necessidade.
6.  **Testes de equivalência:** comprovar que o TechDir continua
    funcionando após cada extração.
7.  **Segundo caso de uso:** implementar um diretório de outro segmento
    para validar que a abstração atende a necessidades distintas.
8.  **Novo repositório:** criar `develop-your-directory` apenas quando
    houver um núcleo suficientemente estável e uma proposta de produto
    clara.
9.  **Publicação e manutenção:** definir versionamento, documentação,
    compatibilidade, releases e suporte apenas se o framework for
    efetivamente lançado.

Agentes podem ajudar a mapear dependências, identificar duplicações,
mover código, ajustar imports, gerar testes, atualizar documentação e
criar o segundo exemplo. Entretanto, a decisão sobre o que é realmente
genérico, o desenho das APIs públicas e a aceitação dos trade-offs devem
permanecer sob revisão humana.

## 17.3 Práticas leves que ajudam sem atrasar o TechDir

Adotar somente estas medidas durante o desenvolvimento normal:

-   separar responsabilidades de domínio de detalhes de UI e
    infraestrutura;
-   evitar dependências circulares entre módulos;
-   manter contratos públicos pequenos e explícitos;
-   não espalhar regras de negócio em componentes visuais;
-   manter testes para regras críticas;
-   registrar decisões arquiteturais relevantes em ADRs curtos;
-   manter nomes e limites de módulos coerentes com o domínio;
-   evitar hardcoding de valores que já são configuração real do
    TechDir, como locale, URLs e parâmetros operacionais.

Não criar agora: - camada universal de plugins; - sistema genérico de
diretórios; - abstração universal de taxonomia; - API pública para
extensões de terceiros; - sistema de temas white-label; - matriz de
compatibilidade de framework; - pipelines de publicação de pacotes
externos; - documentação de customização para terceiros.

A regra é: **boa modularidade é parte do desenvolvimento do TechDir;
generalização para um produto futuro não é.**

------------------------------------------------------------------------

# 18. Decisões arquiteturais que precisam de ADR

Criar ADRs curtos para decisões que tenham impacto duradouro. Não
transformar cada escolha de implementação em documento formal.

ADRs iniciais sugeridos:

1.  `ADR-001`: monorepo Cargo + pnpm + Turbo.
2.  `ADR-002`: arquitetura client-safe vs server-only dos crates Rust.
3.  `ADR-003`: estratégia WASM e UniFFI.
4.  `ADR-004`: API REST, WebSocket e versionamento de eventos.
5.  `ADR-005`: SQLite, topologia e plano de backup.
6.  `ADR-006`: autenticação, sessão e autorização.
7.  `ADR-007`: MCP e modelo de permissões.
8.  `ADR-008`: design tokens e geração multiplataforma.
9.  `ADR-009`: taxonomia de TI, perfis e competências.
10. `ADR-010`: chat, sincronização e idempotência.
11. `ADR-011`: suporte desktop e browsers.
12. `ADR-012`: privacidade, consentimento, retenção e auditoria.

Cada ADR deve conter contexto, decisão, alternativas consideradas,
consequências, riscos e status. ADRs podem ser curtos; o objetivo é
preservar decisões importantes, não burocratizar o trabalho.

------------------------------------------------------------------------

# 19. Critérios de aceitação do bootstrap

O bootstrap inicial deve ser considerado concluído quando os itens
aplicáveis ao primeiro incremento estiverem comprovados.

## 19.1 Repositório e toolchain

-   [ ] Cargo workspace compila.
-   [ ] pnpm workspace instala e executa checks.
-   [ ] Toolchains estão fixadas e documentadas.
-   [ ] Comandos de desenvolvimento e validação estão funcionando.
-   [ ] `.env.example` não contém segredos.
-   [ ] `AGENTS.md` explica arquitetura, comandos e limites.
-   [ ] CI inicial executa checks relevantes.

## 19.2 Aplicações

-   [ ] Web Next.js compila.
-   [ ] Android compila e executa testes básicos.
-   [ ] Desktop Iced compila no ambiente-alvo escolhido.
-   [ ] Browser Extension WXT gera pacote Manifest V3.
-   [ ] API Axum inicia e responde health check.
-   [ ] SQLite inicializa por migrations.
-   [ ] OpenAPI é gerado e validado.
-   [ ] MCP Server inicia e responde handshake no transporte
    selecionado, quando incluído no incremento.

## 19.3 Rust compartilhado

-   [ ] Existe ao menos um crate client-safe com testes.
-   [ ] O crate é consumido nativamente pelo Desktop.
-   [ ] O binding WASM é consumido pelo Web.
-   [ ] O binding UniFFI é consumido pelo Android.
-   [ ] As fronteiras de dependência client-safe/server-only estão
    verificadas.
-   [ ] Os custos de integração foram medidos em uma operação
    representativa.

## 19.4 Produto

-   [ ] A primeira jornada vertical prioritária funciona de ponta a
    ponta.
-   [ ] Regras críticas são testadas.
-   [ ] Autorização é aplicada no backend.
-   [ ] Dados públicos e privados têm tratamento distinto.
-   [ ] Logs não expõem segredos nem conteúdo sensível.
-   [ ] O fluxo pode ser demonstrado em ambiente de staging.

Não condicionar o primeiro lançamento à conclusão de todos os módulos,
plataformas ou itens futuros da arquitetura-alvo. Definir um subconjunto
de lançamento com critérios funcionais próprios.

------------------------------------------------------------------------

# 20. Pontos que não devem ser decididos por suposição

O agente deve registrar como pendências, sem bloquear o bootstrap quando
não forem necessárias ao incremento atual:

-   sistemas operacionais e arquiteturas definitivos para Desktop;
-   browsers e versões suportados pela extensão;
-   hospedagem e topologia de produção;
-   autenticação inicial (senha, OAuth/OIDC, passkeys ou combinação);
-   provedor de e-mail e push;
-   armazenamento de arquivos e imagens;
-   política de E2EE para chat;
-   política de perfil público e indexação por mecanismos de busca;
-   modelo definitivo de matching e explicabilidade;
-   requisitos de integração com ATS/HRIS externos;
-   limites de retenção e exportação de dados;
-   política de monetização e quais recursos são pagos;
-   estratégia de distribuição e atualização dos aplicativos;
-   requisitos de observabilidade e suporte operacional.

Não introduzir multi-tenancy complexo só porque o TechDir poderá
inspirar outros diretórios no futuro. A operação inicial deve atender ao
TechDir.

------------------------------------------------------------------------

# 21. Referências técnicas oficiais

As versões de bibliotecas devem ser verificadas no momento da
implementação. Fixar versões compatíveis e atualizar de forma
controlada; não copiar números de versão deste documento como requisito
permanente.

-   Next.js App Router: https://nextjs.org/docs/app
-   pnpm Workspaces: https://pnpm.io/workspaces
-   Turborepo: https://turbo.build/repo/docs
-   WXT: https://wxt.dev/
-   Rust: https://www.rust-lang.org/learn
-   Cargo Workspaces:
    https://doc.rust-lang.org/book/ch14-03-cargo-workspaces.html
-   Axum: https://docs.rs/axum/latest/axum/
-   SQLx: https://docs.rs/sqlx/latest/sqlx/
-   SQLite: https://www.sqlite.org/docs.html
-   UniFFI: https://mozilla.github.io/uniffi-rs/
-   wasm-bindgen: https://rustwasm.github.io/wasm-bindgen/
-   Iced: https://iced.rs/
-   Jetpack Compose: https://developer.android.com/compose
-   Android architecture:
    https://developer.android.com/topic/architecture
-   RMCP, SDK Rust para MCP: https://rust.sdk.modelcontextprotocol.io/
-   OpenAPI: https://www.openapis.org/
-   Utoipa: https://docs.rs/utoipa/latest/utoipa/
-   Playwright: https://playwright.dev/docs/intro
-   Vitest: https://vitest.dev/guide/
-   Style Dictionary: https://styledictionary.com/

------------------------------------------------------------------------

# 22. Instrução final ao agente de codificação

Trate este documento como **plano de arquitetura e bootstrap do
TechDir**, não como autorização para implementar todo o produto de uma
só vez.

Primeiro inspecione o repositório existente, branches, remotes,
arquivos, dependências, instruções e estado atual. Preserve trabalho
existente. Não crie outro repositório para um framework genérico. Em
seguida, proponha um plano de execução curto e implemente o bootstrap em
incrementos verificáveis.

Prioridades:

1.  preservar e compreender o trabalho existente;
2.  estabelecer o monorepo e toolchains reproduzíveis;
3.  fazer as aplicações prioritárias compilarem;
4.  provar o compartilhamento real de um módulo Rust entre plataformas;
5.  estabelecer API, contratos, persistência e segurança;
6.  implementar as jornadas essenciais do TechDir;
7.  preparar testes, CI, agentes e documentação na medida necessária;
8.  lançar, observar e evoluir o TechDir.

Não marcar um item como concluído sem evidência executável. Não
preencher o repositório com crates, agentes ou workflows vazios apenas
para reproduzir a árvore ideal. Quando houver dúvida que altere
arquitetura, apresentar alternativas e registrar ADR curto. Não atrasar
uma funcionalidade de produto para construir abstrações destinadas
somente ao eventual `develop-your-directory`.

**Resultado esperado:** um único monorepo `techdir.com.br`, com
aplicações multiplataforma e módulos Rust compartilhados onde fizer
sentido, focado em entregar, lançar e evoluir o ecossistema TechDir. A
eventual criação do `develop-your-directory` será uma iniciativa futura,
condicionada à demanda e executada a partir de componentes comprovados
do TechDir, com apoio de agentes de IA e revisão humana.
