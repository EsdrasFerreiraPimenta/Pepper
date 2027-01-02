# Brazil Field Intelligence

Site estático (HTML, CSS e JavaScript, sem build). Para ver localmente: `python3 -m http.server` nesta pasta e abra `http://localhost:8000`.

- `index.html`: textos e seções
- `styles.css`: identidade visual, layout e animações
- `script.js`: lente, camadas do hero, cenas de rolagem, mapa e formulário
- `i18n.js`: textos em espanhol e português (o inglês fica no `index.html`)
- `map.js`: contorno do Brasil e do Paraná ([@svg-maps/brazil](https://www.npmjs.com/package/@svg-maps/brazil), CC BY 4.0, adaptado)
- `assets/img/`: produtos recortados das fotos e das imagens de referência; os arquivos `-x` são a versão vista pela lente

## Publicar no Cloudflare Pages

1. `python3 publish.py https://SEU-PROJETO.pages.dev` monta a pasta `dist/` com os arquivos públicos, canonical, sitemap e robots.txt.
2. `npx wrangler pages deploy dist --project-name SEU-PROJETO` envia a pasta (pede login na sua conta Cloudflare).

`_headers` define segurança e cache. Se mudar o único script escrito dentro do `index.html`, atualize o código `sha256-` na política CSP.

## Antes de publicar

- Confirme que `info@brazilfieldintelligence.com` existe (aparece em `index.html`, nos dados estruturados e em `script.js`).
- O formulário abre o aplicativo de e-mail do visitante. Para receber direto, ligue o envio em `script.js` a um serviço de formulários.
- Confirme os direitos de uso das imagens e revise as afirmações, os serviços e a cobertura.
