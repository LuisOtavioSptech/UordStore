---
trigger: always_on
---
# Segurança
- Segredos só no `.env`. Nunca no front-end, em log ou em commit.
- Pedido ou mensalidade só vira "pago" após o back-end receber o webhook, validar a assinatura e consultar o pagamento na API.
- Processe cada webhook uma única vez (o mesmo aviso pode chegar repetido).
- Preço, desconto e total são calculados no servidor, a partir do banco.
- Toda rota privada confere o usuário; rota de admin confere o papel.
- RLS ativado em todas as tabelas.
- Nunca armazene dados de cartão.
- Use apenas credenciais de teste. Não apague dados nem faça deploy sem pedir.
