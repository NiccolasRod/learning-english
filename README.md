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
- `src/content.ts` textos dos módulos e do ciclo de 7 dias
- `src/index.css` paleta (`@theme`): brand indigo `#4f46e5`, streak `#f97316`, XP `#10b981`
- `prototype/` protótipo original do app (HTML único + manifest + service worker), mantido como referência; não faz parte do build
