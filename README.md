# Portfólio — Leonardo Moreno

Portfólio pessoal desenvolvido com **Next.js (App Router)**, **React 19**, **TypeScript** e **Framer Motion**, focado em clareza visual, animações fluidas e experiência centrada no usuário.

---

## Principais recursos

- **Tema Claro / Escuro (`ThemeToggle`)**: alternância entre os modos `light` e `dark` com persistência em `localStorage`, detecção automática via `prefers-color-scheme`, adaptação do GIF da Hero no modo escuro e animação em tela cheia de Lua e Sol durante a troca.
- **Internacionalização PT / EN (`LanguageProvider` e `LanguageToggle`)**: alternância dinâmica entre Português (`pt-BR`) e Inglês (`en`) com bandeiras em SVG, persistência em `localStorage` e traduções centralizadas em `src/data/translations.ts`.
- **Tema sazonal de Natal automático (`src/utils/christmas.ts`)**: ativado automaticamente apenas durante o mês de dezembro (`date.getMonth() === 11`), exibindo neve em canvas (`Snowfall`), luzinhas animadas no topo (`ChristmasLights`), gorro de Papai Noel no `L` do logo (`Header`), enfeites pendentes na Hero (`ChristmasOrnaments`) e detalhes festivos no rodapé e no tooltip de clique direito.
- **Seção interativa de LeetCode (`LeetCodeSection`)**: bloco bem-humorado com mini editor do problema `1. Two Sum` e botão interativo para simular execuções.
- **Easter eggs**:
  - Digite **`leo`** em qualquer página (fora de campos de texto) para transformar o logo em um olho cósmico que pisca.
  - Digite **`sinon`** para abrir múltiplos terminais com efeito pontilhado e mensagem de boas-vindas.
  - Clique com o **botão direito** na página para exibir a mensagem personalizada (`RightClickLove`).
- **Transições e revelação no scroll**: suporte a View Transitions (`ViewTransitionProvider`) e animações de entrada com `ScrollReveal` (Framer Motion).

---

## Tecnologias utilizadas

| Tecnologia | Versão / Pacote | Uso |
| --- | --- | --- |
| Next.js | `16.1.1` | Framework React (App Router + Turbopack) |
| React | `19.2.3` | Biblioteca de interface |
| TypeScript | `^5` | Tipagem estática |
| Framer Motion | `^12.24.7` | Animações de scroll (`ScrollReveal`) |
| Tailwind CSS | `^4` | Utilitários CSS via PostCSS |
| ESLint | `^9` | Lint com `eslint-config-next` |
| Vercel Analytics | `^1.6.1` | Métricas de acesso |

---

## Pré-requisitos

Antes de começar, certifique-se de ter instalado na máquina:

- **Node.js** `20+` (compatível com `@types/node` `^20` e Next.js `16`)
- **npm** (acompanha o Node.js; o repositório utiliza `package-lock.json`)
- **Git**

---

## Como rodar localmente

### 1. Clonar o repositório

```bash
git clone https://github.com/sinonScripter/portifolio.git
cd portifolio
```

### 2. Instalar as dependências

```bash
npm install
```

> Dica: se quiser instalar exatamente as versões travadas no `package-lock.json`, use `npm ci`.

### 3. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Depois, abra [http://localhost:3000](http://localhost:3000) no navegador. As alterações nos arquivos são recarregadas automaticamente.

### 4. Gerar e testar o build de produção

```bash
npm run build
npm run start
```

> Observação: o projeto carrega a fonte `Inter` via `next/font/google` em `src/app/layout.tsx`, portanto o comando `npm run build` precisa de conexão com a internet para baixar os arquivos da fonte durante o build.

---

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento Next.js com Turbopack em `http://localhost:3000` |
| `npm run build` | Gera o build otimizado para produção na pasta `.next` |
| `npm run start` | Inicia o servidor Next.js em modo produção (requer `npm run build` antes) |
| `npm run lint` | Executa o ESLint em todo o projeto |
| `npx tsc --noEmit` | Verifica os tipos TypeScript sem gerar arquivos de saída |

---

## Estrutura do projeto

```text
.
├── .github/
│   └── dependabot.yml          # Atualizações semanais automáticas de dependências npm
├── public/
│   ├── assets/                 # Imagens e GIFs usados nos cases e na página About
│   └── hero.gif                # Ilustração animada da seção Hero
├── src/
│   ├── app/
│   │   ├── about/              # Página Sobre (/about)
│   │   ├── cases/
│   │   │   ├── [slug]/         # Página dinâmica de cases (/cases/[slug])
│   │   │   ├── medgrupo/       # Case MedGrupo (/cases/medgrupo)
│   │   │   └── scooby-cade-voce/ # Case Scooby Cadê Você (/cases/scooby-cade-voce)
│   │   ├── globals.css         # Variáveis de tema (--bg, --text, --surface, --border) e base global
│   │   ├── home.css            # Estilos da página inicial
│   │   ├── layout.tsx          # Layout raiz, tema inicial, Analytics e providers
│   │   └── page.tsx            # Página inicial (/)
│   ├── components/
│   │   ├── ChristmasEffects.tsx    # Controla neve e luzinhas de Natal
│   │   ├── ChristmasLights.tsx     # Pisca-pisca fixo no topo
│   │   ├── ChristmasOrnaments.tsx  # Bolinhas de Natal pendentes na Hero
│   │   ├── Footer.tsx              # Rodapé com detalhes sazonais e tradução
│   │   ├── Header.tsx              # Cabeçalho, gorro no L, easter egg "leo" e controles
│   │   ├── LanguageProvider.tsx    # Contexto e persistência de idioma (PT/EN)
│   │   ├── LanguageToggle.tsx      # Botão com bandeiras BR/US para troca de idioma
│   │   ├── LeetCodeSection.tsx     # Seção interativa sobre desafios Easy no LeetCode
│   │   ├── RightClickLove.tsx      # Tooltip personalizado ao clicar com o botão direito
│   │   ├── ScrollReveal.tsx        # Animação de entrada ao rolar a página
│   │   ├── SinonEasterEgg.tsx      # Easter egg de terminais ao digitar "sinon"
│   │   ├── Snowfall.tsx            # Efeito de neve em <canvas>
│   │   ├── ThemeToggle.tsx         # Alternador de tema com transição Lua/Sol
│   │   └── ViewTransitionProvider.tsx
│   ├── data/
│   │   ├── cases.ts
│   │   ├── featuredCases.ts
│   │   ├── medgrupo.ts
│   │   └── translations.ts     # Dicionário completo PT-BR / EN
│   └── utils/
│       └── christmas.ts        # Função isChristmasSeason() e hook useChristmasSeason()
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Configurações e variáveis de ambiente

- **Variáveis de ambiente (`.env`)**: não é necessário criar nenhum arquivo `.env` para rodar o projeto localmente.
- **Google Analytics**: configurado em `src/app/layout.tsx` com o ID `G-Z3JG2E8KMV` via `next/script` (`strategy="afterInteractive"`).
- **Testar o tema de Natal fora de dezembro**: abra `src/utils/christmas.ts` e ajuste temporariamente a função `isChristmasSeason` para retornar `true`.

---

## Fluxo de contribuição, Dependabot e Deploy

- **Dependabot**: configurado em `.github/dependabot.yml` para verificar atualizações de pacotes `npm` toda segunda-feira às `09:00` (`America/Sao_Paulo`), abrindo Pull Requests com prefixo `chore(deps)`.
- **Branch padrão (`main`)**: se o repositório estiver com regra de proteção ativa exigindo Pull Request (`0` aprovações para desenvolvimento solo), trabalhe sempre em uma branch separada:

```bash
git checkout -b feat/nome-da-alteracao
git add .
git commit -m "feat: descreva sua alteração"
git push -u origin feat/nome-da-alteracao
```

Depois, abra o Pull Request para `main` no GitHub e faça o merge.

- **Deploy**: integrado à **Vercel**, com geração automática de previews em Pull Requests e deploy de produção ao atualizar a branch `main`.

---

## Solução de problemas comuns

### Erro `Unable to acquire lock at .next/dev/lock` ou porta `3000` em uso
Significa que já existe outra instância do `next dev` rodando nesse projeto.
- Acesse `http://localhost:3000` para verificar se o servidor já está ativo, ou encerre o processo antigo antes de rodar `npm run dev` novamente.

### Falha no `npm run build` sem internet
Como `src/app/layout.tsx` utiliza `next/font/google` (`Inter`), é necessário estar conectado à internet na hora do build de produção.
