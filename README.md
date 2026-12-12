# Сүүн Зам - цагаан идээний онлайн дэлгүүр (SPA)

Монгол цагаан идээг танилцуулж, онлайнаар худалдах Single Page Application. Framework, build хэрэгсэлгүй, зөвхөн Vanilla JavaScript (ES modules) болон CSS.

**Онцлог:** hash router (параметртэй), хуудас тус бүрийн файл, `renderPageLayout`, navbar component, Монгол/Англи хэл (reload-гүй), бүтээгдэхүүний хайлт/шүүлт, сагс (localStorage), захиалгын формын шалгалт.

## Ажиллуулах
`docs/index.html`-ийг VS Code-ийн **Live Server**-ээр нээнэ (ES module тул `file://`-ээр биш http-ээр нээх ёстой). Эсвэл:

    npx http-server docs -p 8080

## Бүтэц
    docs/
      index.html
      css/main.css            өнгө, фонт (:root хувьсагч)
      js/app.js, router.js, routes.js
      js/pages/               route бүрийн хуудас
      js/layouts/pageLayout.js
      js/components/          navbar, footer, productCard, toast
      js/services/            productService, cartService (data layer)
      js/data/products.js     бүтээгдэхүүний өгөгдөл
      js/i18n/                translations, i18n
      js/fn/format.js

## GitHub Pages
Settings → Pages → Branch `master`, folder `/docs`.
