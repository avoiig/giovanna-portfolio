# Portfólio — Giovanna Santos

Portfólio estático, responsivo e pronto para GitHub Pages. O projeto separa a trajetória profissional de um museu pessoal interativo, com quatro salas visíveis — Música, Artesanato, Interesses Diversos e Fotografia — e uma Sala dos Gatos secreta. A seção **Acervo técnico** exibe um arquivo interativo de dados e pesquisa com hotspots sobre uma imagem de gaveta de fichário.

## Sala dos Gatos

Clique cinco vezes no gato preto que passeia pela página. Uma porta secreta aparecerá na planta do museu e dará acesso a uma sala jogável em pixel art, vista de frente, com um gato tigrado e um snowshoe.

- Use **A/D** ou **←/→** para andar.
- Use **Espaço** para pular.
- Use **E** para interagir com os objetos da sala.
- Use **Q** para alternar entre os gatos.
- No celular, use os controles exibidos abaixo do jogo.

## Publicar no GitHub Pages

1. Crie um repositório novo no GitHub.
2. Envie todos os arquivos desta pasta para a raiz do repositório.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch **main**, pasta **/(root)** e salve.

## Personalizar

- Contatos e links: procure por `seuemail@exemplo.com` e pelos links `href="#"` em `index.html`.
- Retrato: substitua o bloco `.portrait-placeholder` por uma imagem, por exemplo `<img src="assets/perfil.jpg" alt="Retrato de Giovanna Santos">`.
- Fotos do museu: em `script.js`, cada peça está no objeto `rooms`. Os blocos abstratos podem ser trocados por imagens.
- Sala dos Gatos: cenário, personagens e falas ficam no bloco `initCatGame()` de `script.js`.
- Arquivo de dados: os dados dos arquivos ficam em `archive-data.json` (extraído de `arquivo_pessoal_dados_pesquisa.html`). A imagem da gaveta está em `assets/archive-drawer.webp`.
- Cores: ficam no início de `styles.css`, dentro de `:root`.

Não há dependências nem etapa de build obrigatória. Basta abrir `index.html` no navegador.
Se quiser gerar uma cópia limpa para publicação, execute `npm run build` e use o conteúdo da pasta `dist`.
