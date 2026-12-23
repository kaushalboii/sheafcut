# sheafcut.florist

Website builder and live stem-by-stem bouquet studio for independent florists — built as a fast, zero-dependency static site ready for GitHub Pages.

## Features
- **Interactive Bouquet Builder** — 26 illustrated botanical stems, category filters (`Focal`, `Tall`, `Fillers`, `Greens`), presets (`Blush`, `Sunset`, `Meadow`, `White`), wrap/vase switcher, shuffle/clear, live pricing in `INR`, `GBP`, and `USD`, and interactive recipe request modal.
- **Animations & Motion Accessibility** — Swaying side-hero stems with pointer parallax, clipped scroll-reveal headings, marquee gallery, animated studio backdrop wipe switcher, scroll parallax drift on the final stem burst, pointer-reactive 35-stem footer meadow, and a persistent WCAG `Pause animations` toggle.
- **Interactive UI Cards & Modals** — Recipe accept/decline demo, delivery date selector, driver delivery round toggles, design gallery with category filters, embed snippet copier, bouquet price calculator, and instant local help chat assistant.

## Local Preview
Open `index.html` directly or serve locally:
```bash
python -m http.server 8080
```

## Custom Domain (`sheafcut.florist`)
To connect a custom domain on GitHub Pages, add a `CNAME` file containing `sheafcut.florist` and point your DNS records to GitHub Pages.
