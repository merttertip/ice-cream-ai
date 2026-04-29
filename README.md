# 🍦 The Artisanal Scoop

> Bu proje, yapay zeka desteğiyle geliştirilmiş bir React + Redux dondurma mağazası uygulamasıdır.

React, Tailwind CSS, Redux Toolkit ve json-server ile geliştirilmiş zanaatkar dondurma mağazası arayüzü.

Proje; ürün listeleme, API'den veri çekme, servis tipi seçerek sepete ekleme, sağdan açılan sepet drawer'ı ve unit test kapsamı içerir.

![](Screen.gif)

## ✨ Özellikler

- Vite + React tabanlı modern frontend
- Tailwind CSS v4 ile özel tasarım sistemi
- json-server ile mock REST API
- Redux Toolkit ile sepet yönetimi
- Aynı ürünün farklı servis tiplerini ayrı sepet satırı olarak tutma
- Aynı ürün + aynı servis tipi eklendiğinde adet artırma
- Sepet drawer içinde adet artırma, azaltma, silme ve sepeti onaylama
- Loading, error ve empty state yönetimi
- Jest + React Testing Library ile unit testler

## 🧰 Teknolojiler

- React 19
- Vite 8
- Tailwind CSS 4
- Redux Toolkit
- React Redux
- json-server
- Jest
- React Testing Library
- ESLint

## ✅ Testler

Projede kritik davranışlar için unit testler yazılmıştır:

- `basketSlice`
- `ProductCard`
- `Products`
- `TopNavBar / BasketDrawer`

## 📁 Proje Yapısı

```txt
src/
  components/
    Products/
      ProductCard.jsx
      Products.jsx
    TopNavBar/
      TopNavBar.jsx
    Hero.jsx
    FeatureBento.jsx
    Footer.jsx
  config/
    api.js
  data/
    homeData.js
  store/
    basketSlice.js
    store.js
  utils/
    formatters.js
```

## 🌍 English Summary

The Artisanal Scoop is an AI-assisted React and Redux ice cream shop project. It includes a Tailwind CSS interface, json-server mock API, product listing, serve type selection, Redux Toolkit basket management, a basket drawer, and Jest + React Testing Library unit tests.

To run the project, start the mock API with `npm run api`, then start the frontend with `npm run dev`.
