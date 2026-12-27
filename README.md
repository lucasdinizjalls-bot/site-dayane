# Site Dayane Maquiagem

O GitHub Pages publica o `index.html` e a pasta `assets` desta raiz, e o site de noivas na pasta `noivas/` (dayanemaquiagem.com.br/noivas).

O código que gera o site fica em `fonte/`. Para mudar algo:

1. Site de noivas: edite `fonte/noivas/src/Noivas.tsx`. Site principal: edite `fonte/src/Pagina.tsx` (textos, seções e perguntas do questionário) ou `fonte/src/contato.ts` (WhatsApp).
2. Dentro de `fonte/`, rode `npm install` e `npm run build`.
3. Envie as mudanças para a branch `main`.
