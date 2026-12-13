# Animated Landing Experience

One croissant, centre stage, transformed by scroll. It splits into layers, pistachio cream appears inside, chocolate pours over, berries and gold land, a deep green box rises around it, and a ribbon ties itself. Price and call to action arrive last.

**Live demo:** https://zainulabedinbaig.github.io/animated-landing-experience/

![Preview](docs/preview.jpg)

## Why

Product pages usually list features. This demo shows the other approach: a pinned, cinematic story where each stage earns the next, and price and call to action arrive at the moment of highest desire. The pattern suits food, beauty, fragrance, jewellery and gift brands.

## How it works

- Plain HTML, CSS and vanilla JavaScript. No build step, no dependencies.
- The same croissant cutout stays centre stage for the whole story, duplicated as top and bottom halves with diagonal clip-paths so it genuinely splits open.
- Layered real-photography elements composite in place: interior layers, pistachio cream band, chocolate overlay, berries, CSS gift box and an SVG ribbon that draws itself.
- Scroll progress is eased with a lerp loop and split into seven smoothstep segments, so each transformation finishes before the next begins.
- Editorial serif typography, dark green and gold palette, film grain, vignette and a gold progress rail.
- Transform and opacity only, updated inside `requestAnimationFrame`.
- `prefers-reduced-motion` visitors get a still hero and the full copy below, without scroll animation.
- Responsive down to small phones; keyboard focus states kept visible; descriptive alt text on every photograph.

## Photography

Real food photography from Pexels, used under the Pexels licence, optimised and stored in `assets/` so the demo loads fast and never depends on hotlinks:

- Hero and layers: croissants on a dark surface, by **ready made** — https://www.pexels.com/photo/pair-of-fresh-yummy-croissants-on-black-glass-surface-3850433/ and https://www.pexels.com/photo/two-brown-bread-3850374/
- Pistachio cream pastry, by **PEEP THIS PHOTO** — https://www.pexels.com/photo/delicious-pistachio-cream-pastry-on-black-plate-31846710/
- Chocolate and strawberry croissant, by **Daka** — https://www.pexels.com/photo/croissant-with-chocolate-glaze-20819705/
- Green and gold gift box, by **Grzegorz Lewandowski** — https://www.pexels.com/photo/elegant-gift-box-with-green-and-gold-ribbons-31496295/

Atelier Lumière is a fictional brand. Copy, design and code are original.

## Run it

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Make it yours

1. Replace `assets/croissant.png` with a transparent cutout of your product, and swap the filling/topping photographs.
2. Edit the seven captions in `index.html`.
3. Change the palette in `styles.css` under `:root`.

## Daily series

Day 1 of a daily animated-website series: one original animated demo a day, published live, with a short reel showing the scroll.

## Author

Zain ul Abedin Baig, senior full-stack engineer, Manchester, UK.
[GitHub](https://github.com/zainulabedinbaig) · [Techzimmo](https://techzimmo.co.uk)

## Licence

Code: MIT. See [LICENSE](LICENSE). Photographs remain under the Pexels licence, credited above.
