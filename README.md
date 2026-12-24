# vitordotpy.github.io

Página do [PhantomOverlay](https://github.com/Vitordotpy/PhantomOverlay) (e, menor, do
[Attack Shark Profile Switcher](https://github.com/Vitordotpy/Attack-Shark-Profile-Switcher)): https://vitordotpy.github.io

Site estático (HTML, CSS e JS, sem build e sem nada de terceiros). A versão mais recente, a data e o tamanho dos instaladores vêm da
API pública do GitHub; os botões usam `releases/latest/download/...`, então sempre baixam a última versão sem precisar mexer no site.
O botão principal vira "Baixar para Linux" no Linux; no celular aparece um aviso para mandar o link ao PC.

## Textos (três idiomas)
- Português fica no `index.html`, em elementos com `data-i18n="chave"` (texto), `data-i18n-alt` (alt de imagem) e `data-i18n-aria` (aria-label).
- Inglês e espanhol ficam no `app.js` (objetos `en` e `es`), com as mesmas chaves. Toda chave nova precisa existir nos dois.
- O idioma vem de `?lang=pt|en|es`, depois da escolha salva e por fim do idioma do navegador.

## Imagens
- `img/<idioma>/*.webp`: telas do app em cada idioma (mesmos nomes nas três pastas): `dash`, `sensors`, `gpu`, `bottleneck`
  (janela inteira, 1320×840) e `overlay`, `bench`, `upscale`, `soundpad`, `wallpaper`, `share-watch` (sem a barra lateral, 1050×840);
  `share-host` é só a coluna da sala (645×660).
- `img/hero-game.webp`: cena de montanhas própria (shader feito para o site, sem arte de jogo de terceiros) com o overlay real por cima.
- `img/desktop-aurora-anim.webp` (animado) e `img/desktop-aurora.webp` (parado, para quem pede menos movimento): o exemplo Aurora como papel de parede.
- `img/og.png` (1200×630): imagem de compartilhamento (Open Graph / X). `logo.svg`, `favicon.*` e `apple-touch-icon.png`: ícone.

### Como as telas foram geradas (v0.32.0)
Com o app publicado para Linux (`dotnet publish ... -r linux-x64`), numa tela virtual (`xvfb-run`), com HOME/XDG_CONFIG_HOME falsos:

```
PHANTOM_SHOT_LANG=en PhantomOverlay --minimized --screenshot dash.png Dash
```

Telas usadas: `Dash`, `Sensors`, `Gpu`, `Bottleneck`, `Overlay`, `Bench`, `Upscale`, `Soundpad`, `Wallpaper`. Variáveis úteis do app:
`PHANTOM_SHOT_FPS=144` e `PHANTOM_SHOT_GAMENAME=jogo.exe` (jogo simulado no overlay), `PHANTOM_SHOT_OVERLAY=0.02,0.03,v` (salva também
a janela do overlay), `PHANTOM_SHOT_SCROLL=<px>`, `PHANTOM_SHOT_WALLPAPER=1` (liga o papel de parede; o `import -window root` do
ImageMagick pega a área de trabalho), `PHANTOM_SHOT_SETTINGS`/settings.json falso para pôr sons de teste no Soundpad e a Aurora no papel de parede.
O Compartilhar tela foi gravado com `--share-host` e `--share-join` (nomes de teste Ana, Beto e Carla) dentro de `unshare -r -n`, numa
rede isolada sem internet (o endereço 192.168.0.20 e a chave que aparecem são de teste).

Para as capturas, a cópia do código usada tinha dois acréscimos só de desenvolvimento, fora do repositório do app: `PHANTOM_SHOT_USER`/
`PHANTOM_SHOT_HOST` (troca nome de usuário e do PC, para nada pessoal aparecer) e `PHANTOM_SHOT_CLICK`/`PHANTOM_SHOT_WAIT` (clica num botão,
ex. `BtnBench`, e espera antes de capturar). Depois, as PNG viram WebP (qualidade ~82) com Pillow.

Antes de publicar telas novas, confira que não aparecem nome de usuário, nome do PC, IP, chave de sala real, caminhos pessoais nem e-mail.

## Ver localmente
`python3 -m http.server` nesta pasta e abrir http://localhost:8000 (ou `http://localhost:8000/?lang=en`).
