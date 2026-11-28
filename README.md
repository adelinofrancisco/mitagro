# Website Institucional Mitagro (React + Vite + Tailwind CSS)

Aplicação web institucional da **Mitagro, Lda.** construída com React, React Router, Vite e Tailwind CSS.

## Como Executar

```bash
npm install
npm run dev
```

Aceda no navegador em: **`http://localhost:3000`**

Para gerar o build de produção:

```bash
npm run build
```

---

## Rotas e Páginas

- `/` — Início (Hero com carrossel cinematográfico, cadeia conectada, impacto no campo, parceiros e contacto comercial)
- `/sobre` — Sobre nós (história desde 2014, bases logísticas no Huambo e em Luanda, equipa e compromisso comunitário)
- `/projetos` — Projetos Estruturantes (**Fazenda Victória** e **Projeto Pinduka**, incluindo `?tab=pinduka`)
- `/produtos` — Catálogo de produtos agrícolas com filtro por categoria e pedido via WhatsApp
- `/servicos` — 9 soluções mecanizadas e agronómicas
- `/parceiros` — Redes retalhistas abastecidas e parcerias institucionais
- `/galeria` — Galeria fotográfica das operações com lightbox
- `/contactos` — Telefones oficiais, bases logísticas e formulário de contacto

---

## Estrutura do Projeto

```
mitagro/
├── public/
│   ├── logo/             # Logótipo oficial Mitagro
│   ├── parceiros/        # Logótipos dos clientes retalhistas e parceiros institucionais
│   ├── Produtos/         # Imagens de hortícolas, cereais e frutas
│   ├── servicos/         # Fotografias dos serviços mecanizados e irrigação
│   ├── images/           # Fotografias de campo e operações
│   ├── FAZENDA.png
│   ├── logo_pinduka.png
│   └── SobreFVictoria.png
├── src/
│   ├── components/
│   ├── pages/
│   ├── data/mitagroData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── vite.config.js
└── package.json
```
