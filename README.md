# Sites dos sindicatos (SINTRAJF + SINTRAMAÇU)

Um projeto React (Vite + Tailwind + Motion) que gera os dois sites. Cada site tem seu arquivo de dados em `src/sites/`.

## Rodar local
```
npm install
npm run dev                # SINTRAJF
npm run dev:sintramacu     # SINTRAMAÇU
```

## Cloudflare Pages (um projeto pra cada site, mesmo repositório)
- Build command: `npm run build`
- Output directory: `dist/sintrajf` ou `dist/sintramacu`
- Variável de ambiente: `SITE=sintrajf` ou `SITE=sintramacu`

## Créditos
- Fundo do topo: BgMedia (Cult UI), adaptado
- Vídeo e fotos: Pexels (licença livre)
