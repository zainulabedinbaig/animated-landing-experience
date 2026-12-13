# Animated Landing Experience

A realistic, scroll-driven luxury product story. As you scroll, real photography carries one pastry through five moments: dramatic first light, flaky layers, pistachio cream, dark chocolate and berries, and a deep green gift box tied with ribbon.

**Live demo:** https://zainulabedinbaig.github.io/animated-landing-experience/

![Preview](docs/preview.jpg)

## Why

Product pages usually list features. This demo shows the other approach: a pinned, cinematic story where each stage earns the next, and price and call to action arrive at the moment of highest desire. The pattern suits food, beauty, fragrance, jewellery and gift brands.

## How it works

- Plain HTML, CSS and vanilla JavaScript. No build step, no dependencies.
- Five real photographs crossfade inside a sticky full-screen stage while you scroll through a tall story section.
- Each frame gets a slow push-in and gentle parallax drift; scroll position is eased with a lerp loop, so motion feels buttery, never jumpy.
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

1. Replace the five photographs in `assets/` with your product photography, keeping the file names.
2. Edit the five captions in `index.html`.
3. Change the palette in `styles.css` under `:root`.

## Daily series

Day 1 of a daily animated-website series: one original animated demo a day, published live, with a short reel showing the scroll.

## Author

Zain ul Abedin Baig, senior full-stack engineer, Manchester, UK.
[GitHub](https://github.com/zainulabedinbaig) · [Techzimmo](https://techzimmo.co.uk)

## Licence

Code: MIT. See [LICENSE](LICENSE). Photographs remain under the Pexels licence, credited above.
