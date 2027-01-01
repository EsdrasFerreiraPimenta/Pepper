# Brazil Field Intelligence

Site estático (HTML, CSS e JavaScript, sem build). Para ver localmente: `python3 -m http.server` nesta pasta e abra `http://localhost:8000`.

- `index.html`: textos e seções
- `styles.css`: identidade visual, layout e animações
- `script.js`: lente, camadas do hero, cenas de rolagem, mapa e formulário
- `counterfeit-map.js`: dados e comportamento do Brazil Counterfeit Map. Só aparecem no mapa os registros com `verified: true`.
- `map.js`: contorno do Brasil e do Paraná ([@svg-maps/brazil](https://www.npmjs.com/package/@svg-maps/brazil), CC BY 4.0, adaptado)
- `assets/img/`: produtos recortados das imagens de referência; os arquivos `-x` são a versão vista pela lente

## Antes de publicar

- Confirme que `info@brazilfieldintelligence.com` existe (aparece em `index.html` e `script.js`).
- O formulário abre o aplicativo de e-mail do visitante. Para receber direto, ligue o envio em `script.js` a um serviço de formulários.
- Confirme os direitos de uso das imagens e revise as afirmações, os serviços e a cobertura.
