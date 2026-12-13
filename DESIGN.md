# DESIGN.md — Uord Arena

Guia visual oficial da **Uord** (**Uord Fut** + **Uord Store**), extraído de `docs/design/stitch_uord_sports_platform_homepage/uord_design_system.md` e das 7 telas de referência em HTML.

> **Estilo:** Esportivo editorial dark-mode de alto contraste, inspirado em quadra de futsal iluminada à noite — fundos grafite/asfalto, laranja elétrico para ações principais e dourado reservado à coroa e ao pódio.

---

## 1. Cores

### Paleta de Tokens

| Token | Hex | Uso principal |
| :--- | :--- | :--- |
| `primary` | `#FF6B00` | Botões de ação principal (CTA), destaques de marca e bordas ativas |
| `on-primary` | `#0A0A0D` | Texto e ícones sobre fundo `primary` |
| `primary-hover` | `#FF8524` | Estado hover do botão principal |
| `primary-text` | `#FF8C52` | Links, preços (`R$ 00,00`), pontos e textos de destaque sobre fundo escuro |
| `primary-container` | `#351000` | Fundo de badges de status e abas selecionadas |
| `on-primary-container` | `#FFDBCC` | Texto sobre `primary-container` |
| `accent` | `#FFB800` | Coroa do logo Uord, 1º lugar do ranking e destaques de campeonato |
| `on-accent` | `#0A0A0D` | Texto/ícones sobre `accent` |
| `secondary` | `#E4E1E7` | Fundos claros pontuais (ex.: container de leitura do QR Code Pix) |
| `on-secondary` | `#141419` | Conteúdo sobre `secondary` |
| `surface-dim` | `#08080B` | Barra superior (header sticky) e fundos mais profundos |
| `surface` | `#0D0D11` | Fundo padrão das páginas (`body`) |
| `surface-container-low` | `#141419` | Inputs, botões secundários e áreas internas de imagem |
| `surface-container` | `#1B1B22` | Cards padrão, tabelas e painéis |
| `surface-container-high` | `#24242D` | Cabeçalho de tabelas (`thead`) e hover de linhas |
| `surface-container-highest` | `#30303B` | Superfícies de maior elevação |
| `on-surface` | `#F5F4F8` | Texto principal e títulos |
| `on-surface-variant` | `#B8B5C0` | Subtítulos, descrições e rótulos secundários |
| `outline` | `#787680` | Bordas de contraste médio |
| `outline-variant` | `#30303B` | Bordas estruturais `1px` de cards, inputs, tabelas e divisores |
| `outline-accent` | `#FF6B00` | Borda de destaque em cards principais (ex.: Próximo Jogo, Plano Fixo) |
| `success` | `#22C55E` | Confirmações e status positivos |
| `on-success` | `#052E16` | Texto sobre `success` |
| `error` | `#FF5449` | Erros de formulário e alertas destrutivos |
| `on-error` | `#2A2A2A` | Texto sobre `error` |
| `scrim` | `#000000` | Camadas de escurecimento sobre fotos de fundo (hero) |

### Regras de Contraste e Superfície
- **Nunca** use texto branco sobre `#FF6B00` — use `#0A0A0D` (`on-primary`).
- **Nunca** use `#000000` puro como fundo de página; use a escada de superfícies (`#08080B` → `#0D0D11` → `#141419` → `#1B1B22` → `#24242D`).
- Use `outline-accent` (`#FF6B00`) com moderação, apenas em cards focais (Hero, Próximo Jogo, Plano em Destaque).

---

## 2. Fontes (Tipografia)

### Famílias
1. **Barlow Condensed** (`font-display` / `font-headline`) — Títulos de impacto e seções, sempre em **negrito/extrabold itálico caixa alta** (`italic uppercase`).
2. **Commissioner** (`font-title` / `font-body` / `font-label`) — Textos corridos, navegação, rótulos e botões.
3. **Red Hat Mono** (`font-mono`) — Números tabulares (`tabular-nums`): placares, horários (`08h às 11h`), posições no ranking e preços (`R$ 00,00`).
4. **Material Symbols Outlined** — Biblioteca de ícones da interface.

Importação Google Fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;0,800;1,700;1,800&family=Commissioner:wght@400;600;700&family=Red+Hat+Mono:wght@500;600&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet">
```

### Escala Tipográfica

| Token | Família | Tamanho | Peso | Line-height | Letter-spacing | Uso |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-xl` | Barlow Condensed | `72px` | `800` | `74px` | `-1px` | Título principal do Hero (desktop) |
| `display-xl-mobile` | Barlow Condensed | `32px` | `800` | `36px` | `-0.5px` | Título principal do Hero (mobile) |
| `display-lg` | Barlow Condensed | `52px` | `800` | `56px` | `-0.5px` | Títulos de abertura de página (desktop) |
| `display-lg-mobile` | Barlow Condensed | `30px` | `800` | `34px` | `-0.25px` | Títulos de abertura de página (mobile) |
| `headline-lg` | Barlow Condensed | `36px` | `800` | `40px` | `-0.25px` | Títulos de seção (desktop) |
| `headline-lg-mobile` | Barlow Condensed | `26px` | `800` | `30px` | `0px` | Títulos de seção (mobile) |
| `headline-md` | Barlow Condensed | `28px` | `700` | `32px` | `0px` | Subtítulos de destaque, logo `UORD` |
| `title-lg` | Commissioner | `20px` | `700` | `28px` | `0px` | Títulos de cards e produtos |
| `title-md` | Commissioner | `16px` | `700` | `24px` | `0px` | Nomes em tabelas e subtítulos de card |
| `body-lg` | Commissioner | `18px` | `400` | `28px` | `0px` | Parágrafos de destaque (Hero) |
| `body-md` | Commissioner | `15px` | `400` | `23px` | `0px` | Textos corridos e descrições |
| `label-lg` | Commissioner | `14px` | `700` | `20px` | `0.4px` | Botões, links do menu (`uppercase`) |
| `label-sm` | Commissioner | `12px` | `600` | `16px` | `0.5px` | Categorias, badges, `<th>` de tabelas |
| `mono-md` | Red Hat Mono | `15px` | `600` | `22px` | `0px` | Preços, pontos e números de cartão |
| `mono-sm` | Red Hat Mono | `13px` | `500` | `18px` | `0px` | Contador do carrinho, datas/horários, Pix |

---

## 3. Layout, Espaçamento, Bordas e Movimento

- **Grid e Containers:** Canvas desktop de `1440px`, conteúdo centralizado em `max-w-7xl` (`1280px`), grid responsivo de 12 colunas (`< 768px` colapsa para 1 coluna).
- **Espaçamento (`spacing`):**
  - `gutter-xs`: `4px` | `gutter-sm`: `8px` | `gutter-md`: `16px` | `gutter-lg`: `24px` | `gutter-xl`: `32px`
  - `section-sm`: `48px` | `section-lg`: `80px`
- **Arredondamento (`rounded`):**
  - `sm`: `4px` | `DEFAULT`: `8px` (botões e inputs) | `md`: `12px` (cards de produto/tabelas) | `lg`: `16px` (painéis e cards focais) | `xl`: `24px` (imagem do mascote) | `full`: `9999px` (badges e pílulas)
- **Movimento (`motion`):**
  - `state-change`: `150ms ease-out` (hover/focus em botões, bordas e links).
  - `surface-enter`: `240ms cubic-bezier(0.2, 0, 0, 1)` (abertura de menus/painéis).
  - Respeitar `prefers-reduced-motion`.

---

## 4. Componentes

### 4.1 Navegação e Shell
- **Header (`sticky top-0 z-50`):** Fundo `surface-dim/95`, borda inferior `outline-variant`, altura `h-20` (`80px`).
  - **Logo:** SVG da coroa (`text-accent`) + texto `UORD` (`font-headline text-headline-md italic uppercase`).
  - **Links Desktop:** `Fut`, `Store`, `Ranking` em `font-label text-label-lg uppercase text-on-surface-variant hover:text-on-surface`.
  - **Ações:** Botão `Entrar` (`button-secondary`), botão do carrinho (`button-icon` + `badge-numeric`) e botão hambúrguer (`md:hidden`) que abre `#mobile-nav`.
- **Rodapé:** Mesmo container `max-w-7xl`, fundo escuro com borda superior `outline-variant`, links institucionais e redes sociais.

### 4.2 Botões
- **`button-primary`:** `bg-primary text-on-primary hover:bg-primary-hover`, altura/padding generosos (`px-gutter-xl py-gutter-md` ou `px-gutter-lg`), `rounded` (`8px`), `font-label text-label-lg uppercase tracking-wide`.
- **`button-with-icon`:** Mesma base do `button-primary` com ícone `Material Symbols` (`text-title-md`) à esquerda (`gap-gutter-sm`).
- **`button-secondary`:** `bg-surface-container-low border border-outline-variant text-on-surface hover:border-primary hover:text-primary-text`, `rounded` (`8px`), `font-label text-label-lg uppercase`.
- **`button-icon`:** Botão quadrado `w-11 h-11` (`44x44px`), `bg-surface-container border border-outline-variant rounded hover:border-primary hover:text-primary-text`.

### 4.3 Badges (Selos)
- **`badge-status`:** Pílula `rounded-full px-gutter-sm py-gutter-xs bg-primary-container text-on-primary-container border border-primary font-label text-label-sm uppercase` (ex.: `Próximo jogo`, `Mais popular`, `Em estoque`).
- **`badge-numeric`:** Contador circular `min-w-5 h-5 px-gutter-xs rounded-full bg-primary text-on-primary font-mono text-mono-sm tabular-nums` posicionado no canto superior direito (`-top-2 -right-2`) do botão do carrinho.

### 4.4 Cards
- **Card Focal (`card-elevated`):** `rounded-lg bg-surface-container border border-outline-accent p-gutter-lg md:p-gutter-xl` (usado no Próximo Jogo e Plano Mensaleiro Fixo).
- **Card de Produto (`card-action`):** `rounded-md bg-surface-container border border-outline-variant hover:border-primary overflow-hidden flex flex-col justify-between`. Contém imagem `aspect-square bg-surface-container-low`, categoria (`label-sm`), nome (`title-lg`), preço (`mono-md text-primary-text tabular-nums`) e botão `Adicionar` em largura total.
- **Card Informativo / Passo / Categoria:** `rounded-md bg-surface-container border border-outline-variant p-gutter-lg` com ícone ou numeração em destaque.
- **Card de Pódio (Ranking):** Destaque para os 3 primeiros colocados, usando `accent` (`#FFB800`) e ícone de coroa no 1º lugar.

### 4.5 Tabelas (`table-standard`)
- Container `rounded-md border border-outline-variant bg-surface-container overflow-x-auto`.
- Cabeçalho `thead`: `bg-surface-container-high border-b border-outline-variant`, títulos em `font-label text-label-sm uppercase text-on-surface-variant`.
- Linhas `tbody`: `divide-y divide-outline-variant`, hover `hover:bg-surface-container-high`.
- Colunas numéricas (jogos, gols, assistências, pontos) alinhadas à direita com `font-mono text-mono-md tabular-nums` (pontos destacados em `text-primary-text`).

### 4.6 Formulários, Filtros e Seletores
- **Inputs de texto / cartão / Pix:** `px-gutter-md py-gutter-sm rounded border border-outline-variant bg-surface-container-low text-on-surface focus:border-primary focus:ring-primary`. Campos numéricos usam `font-mono`.
- **Abas / Seletores (Pix vs Cartão, Tamanhos P/M/G/GG, Filtros da Store):** Botões em `rounded` ou `rounded-md`; estado ativo com `border-2 border-primary bg-primary-container text-on-primary-container` e inativo com `border border-outline-variant bg-surface-container`.
- **QR Code Pix:** Container claro (`bg-secondary` + `text-on-secondary`) para garantir leitura pela câmera no modo escuro.

---

## 5. Telas de Referência em `docs/design/`

Todas as referências estão em `docs/design/stitch_uord_sports_platform_homepage/`:
- `uord_home_desktop_1440px/code.html` — Home (Hero, Próximo Jogo, Como Funciona, Uord Fut, Ranking, Destaques da Store, Galeria, Rodapé)
- `uord_store_desktop_1440px/code.html` — Catálogo da Store (Categorias, Filtros, Grade de Produtos)
- `uord_produto_desktop_1440px/code.html` — Página de Produto (Galeria com miniaturas, Seletor de tamanho, Adicionar ao carrinho)
- `uord_carrinho_desktop_1440px/code.html` — Carrinho (Lista de itens, controle de quantidade, estado vazio, resumo)
- `uord_pagamento_desktop_1440px/code.html` — Checkout (Seletor Pix/Cartão, QR Code + Copia e Cola, formulário de cartão, resumo)
- `uord_mensaleiros_desktop_1440px/code.html` — Planos de Mensalistas (Avulso, Mensal, Mensaleiro Fixo + barra de confirmação)
- `uord_ranking_desktop_1440px/code.html` — Ranking Completo (Pódio Top 3, busca/ordenação, tabela completa)
