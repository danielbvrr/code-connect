# Plano: página de login (`apps/web`)

Status: implementado, ainda sem commit.

## Objetivo

Criar a página de login conforme o layout, com Atomic Design, já preparada para o reuso na página de cadastro (mesmo layout base, com outro banner e outros campos).

## Assets (`apps/web/public`)

- `banner-login.png`: banner principal.
- `github.png` e `gmail.png`: ícones sociais, já com o nome do provedor na imagem.
- `background-chain.svg`: elos do fundo, desenhado a partir do layout.

## Componentes (`apps/web/src`)

Cada componente tem um teste ao lado.

| Nível | Componentes |
| --- | --- |
| `components/atoms` | `Button`, `Input`, `Checkbox`, `TextLink`, `ArrowRightIcon`, `ClipboardIcon` |
| `components/molecules` | `FormField`, `CheckboxField`, `SocialButton`, `AuthPrompt` |
| `components/organisms` | `LoginForm`, `SocialLogin` |
| `components/templates` | `AuthTemplate` |
| `pages` | `LoginPage` |

## Decisões

- Cores, fonte e tamanho de texto ficam como tokens no `@theme inline` de `src/index.css`.
- Fonte Prompt via `@fontsource/prompt`, escolhida pela aparência do layout.
- Em telas estreitas, o banner fica escondido.
- O código de exemplo do Vite foi removido.

## Verificação

- `pnpm test:web`, `pnpm lint:web` e `pnpm build:web`.
- Comparação visual com o layout em 1920×1300.

## Pendências

- Login e botões sociais não fazem nada: falta a autenticação na API.
- `/cadastro` e `/recuperar-senha` ainda não existem: por ora redirecionam para `/login`.

## Próximo passo: cadastro (em andamento)

1. ~~Adicionar o roteador.~~ Feito com `react-router`, rotas em `src/App.tsx`.
2. Criar o organismo `SignUpForm` com os campos do layout de cadastro (aguarda o layout).
3. Criar a `SignUpPage` com o `AuthTemplate`, o banner próprio (aguarda a imagem), `SocialLogin` e `AuthPrompt`.
