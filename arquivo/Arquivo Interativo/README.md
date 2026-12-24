# Fichário Interativo

Um fichário interativo feito com React 19, Vite 8, TypeScript e Tailwind CSS 4. As pastas abrem ao passar o mouse, podem ser fixadas por clique e fechadas com Escape.

## Pré-requisitos

- Node.js 18+ e npm (ou pnpm/yarn)

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

Abra http://localhost:8443 no navegador.

## Build

```bash
npm run build
```

Os arquivos gerados ficam na pasta `dist/`.

## Preview do build

```bash
npm run preview
```

Abra http://localhost:8443 para ver a versão de produção.

## Publicação

Para publicar em qualquer serviço de hospedagem estática (GitHub Pages, Netlify, Vercel, etc.), faça upload da pasta `dist/`.

### GitHub Pages

1. Configure o `package.json` com um script de deploy usando `gh-pages`:
   ```bash
   npm install -D gh-pages
   ```
2. Adicione em `package.json`:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
3. Execute:
   ```bash
   npm run build
   npm run deploy
   ```

### Netlify / Vercel

Conecte seu repositório e configure a pasta de publicação como `dist/`. Os comandos de build são automaticamente detectados.

## Versão standalone

Também existe uma versão em um único arquivo `fichario.html` que funciona sem instalação — basta abrir com dois cliques.
