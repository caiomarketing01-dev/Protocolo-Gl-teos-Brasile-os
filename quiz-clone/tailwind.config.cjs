// Gera public/q/app.css a partir das classes usadas no bundle clonado (substitui o cdn.tailwindcss.com do original).
// Rodar: npx tailwindcss -c quiz-clone/tailwind.config.cjs -i quiz-clone/input.css -o public/q/app.css --minify
module.exports = {
  content: ['./public/q/app.js', './index.html'],
  theme: { extend: {} },
  plugins: [],
};
