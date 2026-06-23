# Noor Chai — A Moment of Light

Een complete, interactieve meerdere-pagina's website voor het premium chai-merk **Noor Chai**. Gebouwd met React, React Router en Vite. Volledig in het Nederlands, geïnspireerd op Oosterse chai-tradities.

## Snel starten

```bash
cd noor-chai
npm install      # installeert React, React Router DOM en Vite
npm run dev      # start de dev-server op http://localhost:5173
```

Andere scripts:

```bash
npm run build    # productie-build naar /dist
npm run preview  # bekijk de productie-build lokaal
```

## Stack

- **React 19** + **Vite 7** voor een snelle dev-experience
- **React Router DOM 7** voor client-side navigatie
- **Vanilla CSS** met design tokens (CSS custom properties) — geen UI library
- **Inline SVG illustraties** voor de hero, product-tins en story-beelden — geen externe assets nodig
- **Google Fonts** — Cormorant Garamond (serif) + Inter (sans-serif)

## Routes

| Pad | Pagina |
| --- | --- |
| `/` | Home — hero, USP-balk, collectie-preview, verhaal, nieuwsbrief |
| `/over-noor-chai` | Over Noor Chai — verhaal, waarden, ambacht |
| `/collectie` | Volledig productoverzicht met filter en sortering |
| `/product/:slug` | Productdetailpagina met gerelateerde producten |
| `/rituals` | Vier chai-rituelen, bereidingsgids en FAQ |
| `/cadeau` | Cadeausets, cadeaubonnen en wholesale |
| `/winkel` | Aanraders + link naar de volledige collectie |
| `/winkelwagen` | Live winkelwagen met aantal-stepper en verzendlogica |
| `/checkout` | Adresformulier en orderbevestiging |
| `/account` | Inloggen / registreren (front-end only) + mock dashboard |

Onbekende paden tonen een 404-pagina.

## Projectstructuur

```
src/
├── components/        # Header, Footer, Logo, Button, ProductCard, Icons …
├── pages/             # Eén bestand per route + pages.css met gedeelde styles
├── context/           # CartContext (React Context, localStorage-persistentie)
├── data/              # products.js — centrale productdata
├── styles/            # globals.css met design tokens
├── App.jsx            # Routerconfiguratie
└── main.jsx           # Mount + BrowserRouter
```

## Winkelwagen

De winkelwagen is een globale React Context met `useReducer`. State wordt automatisch
naar `localStorage` weggeschreven, dus producten blijven bewaard tussen reloads.

- Toevoegen vanaf homepage, collectie of productpagina
- Aantal aanpassen / verwijderen in `/winkelwagen`
- Live aantal-badge in de header
- Gratis verzending vanaf €40 (live progress in cart summary)
- `/checkout` toont een ordersamenvatting; "Bestelling plaatsen" leegt de cart en toont een bevestiging

## Design tokens

Alle kleuren, fonts en spacing zijn CSS custom properties in
`src/styles/globals.css` — pas één regel aan om je hele site te restylen.

```css
--color-bg-dark:   #2A0E0E;
--color-bg-cream:  #F0E8DD;
--color-accent:    #C4703A;
--font-serif:      'Cormorant Garamond', 'Playfair Display', serif;
--font-sans:       'Inter', sans-serif;
```

## Responsive

- Sticky header met hamburger-menu onder 920px
- Productgrids passen zich aan (4 → 2 → 1 kolommen)
- Cart layout collapsed onder 900px naar één kolom

Geniet van je moment van licht.
