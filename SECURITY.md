# Política de segurança

O TechDir trata dados pessoais e profissionais. Por favor, não abra issue pública com relato de vulnerabilidade.

> Este artefato é mantido em português (pt-BR) por decisão do projeto (`DEC-022`). Os demais artefatos técnicos seguem em inglês.

## Como relatar

Relate uma possível vulnerabilidade em particular ao mantenedor do TechDir (proprietário do repositório), incluindo:

- descrição e impacto;
- componente afetado e revisão;
- passos de reprodução usando apenas dados sintéticos;
- se dados privados, contas ou produção foram envolvidos.

Não inclua credenciais reais, tokens, dados pessoais ou dumps de produção em relatos, issues, logs ou pull requests.

## Notas de escopo

- Segredos nunca pertencem ao Git, a imagens de container, bundles de cliente ou artefatos de CI.
- Autenticação/autorização, privacidade e isolamento entre workspaces são gates de release; veja `pentapro/changes/techdir-launch-foundation/proof.md`.
- A aplicabilidade jurídica/de privacidade (LGPD e regras de recrutamento) exige revisão qualificada; esta política não afirma conformidade.
