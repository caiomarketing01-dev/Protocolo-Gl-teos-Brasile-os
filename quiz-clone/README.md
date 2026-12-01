# Quiz clonado (Método Glúteos Brasileños)

Clone do funil que roda em gluteosappbrazil.site, feito com autorização da mentoria.

- `index.html`: pixel Meta 1801873654412494, UTMify (pixel + UTMs) e InitiateCheckout no clique do checkout.
- `public/q/app.js`: bundle original com estas trocas:
  - checkout → `pay.hotmart.com/N108478003F?checkoutMode=10`
  - imagens em `/q/` (os nomes com espaço e `+` foram renomeados; a foto "50+" estava quebrada no original)
  - valor do bônus em US$ (o original mostrava R$)
  - removidos os 3 bônus (Truco Bumbum Granada, Lista Negra, Granitos); fica só o Soporte Directo
- `public/q/app.css`: fontes locais (`quiz-clone/fonts.css`) + Tailwind compilado a partir das classes do bundle (o original usava o CDN do Tailwind, mais lento). Depois de editar o `app.js`, regere com:
  `npx tailwindcss -c quiz-clone/tailwind.config.cjs -i quiz-clone/input.css -o public/q/app.css --minify`
- `/oferta` abre direto na página de preço.
- O rastreador próprio do mentor (`/t/t.js`, com o pixel dele) foi removido.

## Velocidade
- No build (`vite.config.js`), o CSS e o JS são embutidos no `index.html`: a página abre com 1 requisição.
- A capa já vem pronta dentro de `<div id="root">` (aparece antes do JavaScript). Se mudar o texto da capa no `app.js`, atualize esse HTML também.
- Fontes hospedadas no próprio site (`/q/f/`), com uma fonte de reserva com as mesmas medidas, para o texto não pular quando a Montserrat carrega.
- Imagens redimensionadas para celular; depois que a página carrega, as imagens das próximas etapas são baixadas em segundo plano.
- Ícones de cartão (antes no icons8) servidos de `/q/f/`.

O quiz antigo (React em `src/`) continua no repositório, mas o `index.html` não o carrega mais.
