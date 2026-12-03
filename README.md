# Links El Ternazo

Página de links do El Ternazo (substitui o Linktree), publicada pela Cloudflare (Workers) em **elternazo.com.br/links**.

- Tudo que vai pro ar fica em `public/` (configurado em `wrangler.jsonc`)
- `src/worker.js` serve os arquivos e responde `/api/local` (cidade aproximada do visitante pelo IP)
- Página única: `public/index.html` (o endereço /links leva para ela)
- Imagens e fundos: `public/img/`
- `elternazo.com.br` (sem nada depois) é o site principal: `public/index.html` (inclui os pedidos no topo e “Conheça o El Ternazo” abaixo).
- Para trocar o fundo: altere a linha `--fundo` no início do CSS de `public/index.html`.
