# Animated Landing Experience

**Lox & Crumb — breakfast, built by scroll.** Keep scrolling and a smoked salmon bagel assembles itself layer by layer: toasted sesame base, whipped cream cheese, folded smoked salmon, cucumber, pickled onion and capers, the seeded top, then the finished stack.

**Live demo:** https://zainulabedinbaig.github.io/animated-landing-experience/

![Lox and Crumb finished bagel](docs/preview.jpg)

## How it works

- One pinned stage over a 720vh scroll story, seven stages.
- Each ingredient is a real food photograph, circular-masked and dropped onto an exploded stack with rotation, shadow and eased scroll (lerp loop), so every layer stays visible as the sandwich builds.
- Giant outlined stage words (TOAST, WHIP, CURE, CRUNCH, BITE, SEED, STACK), serif headlines that swap per layer, gold progress rail.
- Final stage lands the finished sandwich photograph with price and order call to action, followed by an ingredient menu section.
- No dependencies, no build step. Responsive, skip link, visible focus, `prefers-reduced-motion` shows the finished stack without scroll animation.

## Run it

Open `index.html`, or serve the folder:

```sh
python3 -m http.server 8000
```

## Credits

Fictional breakfast bar created for this demo. Food photography from Pexels (Pexels licence): Lucie Liz (bagel with salmon, cream cheese bagel) and Stephen Leonardi (gourmet bagels with smoked salmon and dill, finished stack).

Built by Zain ul Abedin Baig — Techzimmo, Manchester. One animated website every day.

## Licence

MIT
