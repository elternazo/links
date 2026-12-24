# Links El Ternazo

Página de links do El Ternazo (substitui o Linktree), publicada pela Cloudflare (Workers) em **elternazo.com.br/links**.

- Tudo que vai pro ar fica em `public/` (configurado em `wrangler.jsonc`)
- `src/worker.js` serve os arquivos e responde `/api/local` (cidade aproximada do visitante pelo IP)
- Página única: `public/index.html` (o endereço /links leva para ela)
- Imagens e fundos: `public/img/`
- `elternazo.com.br` (sem nada depois) é o site principal: `public/index.html` (inclui os pedidos no topo e “Conheça o El Ternazo” abaixo).
- Horários: a lista `HORARIOS` (iguais ao Google) é o padrão; o site lê os dias de funcionamento no cardápio da Saipos e mostra fechado o dia que a loja tirou de lá. Sem resposta da Saipos, vale o padrão.
- Feriados: a lista `ESPECIAIS` em `public/index.html` fecha ou muda o horário por data e mostra o aviso acima das unidades. O aviso some sozinho depois da última data.
- Avisos da faixa que corre: `public/aviso.json`.
- Ingredientes dos burgers em destaque: lista `BURGERS` em `public/index.html` (iguais aos do cardápio da Saipos; não se atualizam sozinhos).
- O botão Pedir só anima na loja aberta que está no meio da tela (`foca()`; `ANIMA_FECHADA = true` anima também as fechadas, para testes).
- Versão anterior do site: commit 6b01854.
