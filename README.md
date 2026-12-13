# Animated Landing Experience

A scroll-driven animated landing page. One product, told slowly: as you scroll, a pastry separates into layers, fills with pistachio cream, gains a chocolate and berry finish, settles into a gift box, and is tied with a ribbon.

**Live demo:** https://zainulabedinbaig.github.io/animated-landing-experience/

![Preview](docs/preview.svg)

## Why

Product pages usually list features. This demo shows the other approach: a pinned, scroll-controlled story where each stage earns the next, and price and call to action arrive at the moment of highest desire. The pattern suits food, beauty, fragrance, jewellery and gift brands.

## How it works

- Plain HTML, CSS and vanilla JavaScript. No build step, no dependencies.
- The story section is tall; the stage is sticky. Scroll progress (0 to 1) drives every transform.
- Each stage is an eased segment of that progress: split, fill, finish, box, ribbon.
- Captions swap per stage, with a progress bar showing how far through the story you are.
- Transform and opacity only, updated inside `requestAnimationFrame`.
- `prefers-reduced-motion` visitors get the finished scene and the full copy, without scroll animation.
- Responsive down to small phones; keyboard focus states kept visible.

## Run it

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Make it yours

1. Swap the inline SVG pastry in `index.html` for your product artwork, keeping the layer class names.
2. Edit the six captions and the stage timings in `script.js` (`seg` calls).
3. Change the palette in `styles.css` under `:root`.

## Daily series

Day 1 of a daily animated-website series: one original animated demo a day, published live, with a short reel showing the scroll.

## Author

Zain ul Abedin Baig, senior full-stack engineer, Manchester, UK.
[GitHub](https://github.com/zainulabedinbaig) · [Techzimmo](https://techzimmo.co.uk)

## Licence

MIT. See [LICENSE](LICENSE).
