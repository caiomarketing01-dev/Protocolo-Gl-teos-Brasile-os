# Quiz clonado (Método Glúteos Brasileños)

Clone do funil que roda em gluteosappbrazil.site, feito com autorização da mentoria.

- `index.html`: pixel Meta 1801873654412494, UTMify (pixel + UTMs) e InitiateCheckout no clique do checkout.
- `public/q/app.js`: bundle original com estas trocas:
  - checkout → `pay.hotmart.com/N108478003F?checkoutMode=10`
  - imagens em `/q/` (os nomes com espaço e `+` foram renomeados; a foto "50+" estava quebrada no original)
  - valor do bônus em US$ (o original mostrava R$)
  - removidos os 3 bônus (Truco Bumbum Granada, Lista Negra, Granitos); fica só o Soporte Directo
- `public/q/app.css`: Tailwind compilado a partir das classes do bundle (o original usava o CDN do Tailwind, mais lento). Depois de editar o `app.js`, regere com:
  `npx tailwindcss -c quiz-clone/tailwind.config.cjs -i quiz-clone/input.css -o public/q/app.css --minify`
- `/oferta` abre direto na página de preço.
- O rastreador próprio do mentor (`/t/t.js`, com o pixel dele) foi removido.

O quiz antigo (React em `src/`) continua no repositório, mas o `index.html` não o carrega mais.
