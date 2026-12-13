# Uord: site 2 em 1

Site de um negócio real com duas áreas e um só login:
- `/fut`: futsal aos sábados (08h às 11h), mensalistas, presença, ranking e estatísticas.
- `/store`: loja (suplementos, acessórios, vestuário, promoções).

## Stack
- Front-end: HTML, CSS e JavaScript puro, em `public/`.
- Back-end: Node.js com Express, em `src/`.
- Banco, login e imagens: Supabase (PostgreSQL).
- Pagamentos: Mercado Pago.

## Fase atual
1. Back-end com dados em memória. 2. Front-end. 3. Banco (Supabase).
- Até a fase 3, não crie tabelas nem use o Supabase. O acesso a dados fica só em `src/repositories/`, para trocar pelo banco sem mexer nas rotas.
- Login é simulado até a fase 3; pagamentos são só de teste.

## Como trabalhar
- Responda em português. O dono do código é estudante: explique decisões em poucas linhas.
- Antes de mudar mais de um arquivo, mostre um plano curto e espere aprovação.
- Faça uma funcionalidade por vez, pequena e testável.
- Não adicione biblioteca nem troque a stack sem perguntar.
- Leia `docs/produto.md` antes de criar telas ou tabelas.
- Para telas, siga o `DESIGN.md` e as referências em `docs/design/`, convertendo para HTML e CSS puro.
- Se faltar uma regra de negócio, pergunte. Não invente preço, plano ou prazo.
- Ao terminar, diga como testar.