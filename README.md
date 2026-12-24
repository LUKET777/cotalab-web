# cotalab-web
Interface web do CotaLab, o mini backoffice de um fundo de investimentos fictício. Ela permite ao administrador acompanhar cotistas, aplicações e resgates e consultar o PL e a cota do fundo, consumindo os dados da API do projeto (cotalab-api). Construída com React e TypeScript.


![CI](https://github.com/LUKET777/cotalab-web/actions/workflows/ci.yml/badge.svg)

## Como rodar

Precisa do Node 22 e da [API](https://github.com/LUKET777/cotalab-api) em `http://localhost:8000`.

```powershell
npm install
npm run dev
```

Abra http://localhost:5173. Para usar outro endereço de API, copie `.env.example` para `.env`.

| Comando | O que faz |
|---|---|
| `npm run lint` | ESLint e Prettier |
| `npm test` | testes de componente e de funções (Vitest) |
| `npm run build` | confere os tipos e gera o site |
| `npm run e2e` | fluxo completo no navegador (Playwright; na primeira vez, `npx playwright install chromium`) |
| `npm run tipos` | gera os tipos a partir do `openapi.json` (copie o da API quando ela mudar) |

## Telas

Dashboard (indicadores, cota × CDI e assistente), Carteira, Boletas (com aplicações, resgates e importação de nota) e Histórico. O fluxo é Login → Dashboard, e o menu leva às outras três. Toda tela tem estado de carregamento, vazio e erro.

## Organização

```
src/
├── api/         chamadas HTTP, cache (TanStack Query) e tipos gerados
├── auth/        login e cadastro
├── components/  peças reutilizáveis: layout, tabela, indicador, estados
├── features/    uma pasta por funcionalidade
└── lib/         formatação de R$, % e datas (Intl, pt-BR)
```
