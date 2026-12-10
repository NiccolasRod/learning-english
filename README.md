# EnglishBoost — landing page

Landing page do EnglishBoost: inglês 15–20 min/dia para carreira e viagens.

Stack: React + TypeScript + Vite + Tailwind CSS v4, com pnpm.

```sh
pnpm install
pnpm dev      # desenvolvimento
pnpm build    # build de produção em dist/
pnpm lint
```

- `src/components/` uma seção da página por arquivo
- `src/content.ts` textos dos módulos, ciclo de 7 dias e caminhos das fotos do topo (`heroImages`, arquivos em `public/images/`)
- `src/index.css` paleta (`@theme`): ink `#0D0D0C`, stone `#7A7673`, silver `#B7B7B7`, mist `#D4D5D7`, bronze `#8E6D4A`; fontes Inter + Instrument Serif
- Animações com `motion` (`src/components/Reveal.tsx`, `Counter.tsx`, `Marquee.tsx`), desligadas quando o sistema pede "reduzir movimento"
- `src/play/` jogos abertos pelo "Começar" (`#jogar`): teste de nível na primeira visita, depois um hub com 7 jogos. Conteúdo em `data.ts`, progresso (XP, streak, recordes) no `localStorage` em `progress.ts`. Autoverificação da comparação de frases: `node scripts/match.check.ts`
- `prototype/` protótipo original do app (HTML único + manifest + service worker), mantido como referência; não faz parte do build
