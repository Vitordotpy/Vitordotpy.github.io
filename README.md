# vitordotpy.github.io

Página dos programas [PhantomOverlay](https://github.com/Vitordotpy/PhantomOverlay) e
[Attack Shark Profile Switcher](https://github.com/Vitordotpy/Attack-Shark-Profile-Switcher): https://vitordotpy.github.io

Site estático (HTML, CSS e JS, sem build). A versão mais recente e o tamanho do instalador vêm da API pública do GitHub;
os botões usam `releases/latest/download/...`, então sempre baixam a última versão sem precisar mexer no site.

- Textos em português ficam no `index.html`; inglês e espanhol no `app.js`.
- Telas do PhantomOverlay: `img/po-*.png` (português) e `img/en/`, `img/es/`. Para atualizar, no repositório do app:
  `PhantomOverlay.exe --minimized --screenshot img/po-dash.png Dash` (com `PHANTOM_SHOT_LANG=en` ou `es` para as outras línguas).

Para ver localmente: `python -m http.server` nesta pasta e abrir http://localhost:8000.
