---
trigger: glob
globs: "src/**/*.js"
---
# Back-end
- Separe em `src/routes`, `src/controllers`, `src/services`, `src/repositories`.
- `async/await` com tratamento de erro; respostas JSON com status HTTP correto.
- Valide toda entrada antes de usar.
- Integrações (Supabase, Mercado Pago) ficam em `services`.
