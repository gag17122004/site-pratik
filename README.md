# Pratik Distribuidora — Site Vitrine

Site institucional e vitrine de produtos da **Pratik Distribuidora**, com comparador de preços entre plataformas (Mercado Livre, Shopee e Shein), calculadora de envelopes e área de cliente.

## Visão Geral

A Pratik é uma distribuidora com estoque próprio em São Carlos – SP, especializada em insumos para e-commerce (envelopes de segurança COEX), embalagens e produtos de limpeza industrial. O site serve como vitrine comparadora: exibe os preços do mesmo produto em cada plataforma e destaca onde está mais barato.

## Páginas

| Arquivo | Descrição |
|---|---|
| `index.html` | Página principal — hero, lojas, catálogo, calculadora, avaliações |
| `login.html` | Login de cliente / administrador |
| `cliente.html` | Área do cliente — pedidos e dados de conta |
| `dashboard.html` | Painel administrativo |

## Funcionalidades

- **Comparador de preços por plataforma** — cada card de produto mostra o preço em ML, Shopee e Shein, destacando o menor
- **Calculadora de envelope** — o usuário informa as dimensões do produto e recebe os tamanhos compatíveis com peso por lote
- **Tabela de preços por volume** — 100, 250, 500 e 1.000 unidades com preço unitário progressivo
- **Popup de Atacado B2B** — formulário que abre conversa no WhatsApp
- **Catálogo filtrado por categoria** — Insumos E-commerce, Limpeza & Higiene, Embalagens, Utilidades
- **Autenticação demo** — login com `localStorage` (Admin, Carlos e Ana)
- **Carrinho demo** — persiste em `localStorage`

## Estrutura de Arquivos

```
.
├── index.html       # Página principal
├── login.html       # Login
├── cliente.html     # Área do cliente
├── dashboard.html   # Painel admin
├── shared.css       # Estilos globais (variáveis, grid, componentes)
├── shared.js        # Dados (PRODUCTS, USERS, ORDERS), Auth, Cart, injectNav
└── logo.png         # Logotipo da marca
```

## Dados e Catálogo (`shared.js`)

Todos os produtos, usuários e pedidos são definidos diretamente no `shared.js` (sem backend). Para adicionar ou editar um produto, basta alterar o array `PRODUCTS`:

```js
{
  id: 1,
  name: 'Envelope Segurança 15×20cm',
  cat: 'ecommerce',      // ecommerce | limpeza | embalagens | utilidades
  price: 29.90,
  icon: '📦',
  badge: 'hot',          // hot | sale | new | null
  stars: 4.8,
  reviews: 321,
  specs: ['🛡️ Lacre', '🌑 Opaco', '⚡ COEX'],
  vol: [
    { qty: '100 un', unit: 0.30 },
    { qty: '1.000 un', unit: 0.21 }
  ],
  platforms: [
    { id: 'ml',     name: 'Mercado Livre', price: 29.90, url: ML },
    { id: 'shopee', name: 'Shopee',        price: 31.90, url: SHOP },
    { id: 'shein',  name: 'Shein',         price: 30.90, url: SHEIN }
  ]
}
```

## Usuários Demo

| E-mail | Senha | Papel |
|---|---|---|
| admin@pratik.com.br | admin123 | Admin |
| carlos@loja.com | 123456 | Cliente |
| ana@marketplace.com | 123456 | Cliente |

## Tecnologias

- HTML5, CSS3 e JavaScript puro (sem frameworks ou bundlers)
- Fontes: [DM Sans](https://fonts.google.com/specimen/DM+Sans) + [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) via Google Fonts
- Persistência via `localStorage`

## Como Executar

Abra `index.html` diretamente no navegador, ou sirva com qualquer servidor estático:

```bash
# Python
python -m http.server 8080

# Node.js (npx)
npx serve .
```

## Lojas Oficiais

- [Mercado Livre — Platinum](https://lista.mercadolivre.com.br/_CustId_270921869)
- [Shopee — Indicado](https://shopee.com.br/pratikdist)
- [Shein — Loja Oficial](https://br.shein.com/store/home?store_code=8927176978)
