# Spice Haveli – Indian Restaurant Website

A responsive restaurant landing page built with HTML, CSS and vanilla JavaScript. "Spice Haveli" is a placeholder brand.

## Features

- Responsive layout with a mobile menu
- Menu filtering by category
- "View Full Menu" toggle
- Order list with running total and item removal
- Table booking popup with date and time limits
- Scroll and hover animations
- Reduced-motion support

## Tech Stack

- HTML5
- CSS3 (Grid, Flexbox, custom properties)
- JavaScript (no frameworks or build step)
- Google Fonts: Dancing Script, Oswald, Poppins

## Project Structure

```
├── index.html
├── style.css
├── script.js
├── images/
└── README.md
```

## Getting Started

1. Clone or download this repository.
2. Open `index.html` in a browser.

No installation is needed. An internet connection is required to load the fonts.

## Images

Place these files in `images/`:

| Section | Files |
|---|---|
| Hero and story | `hero.jpg`, `restaurant.jpg`, `thali.jpg` |
| Dishes | `dal.jpg`, `paneer.jpg`, `biryani.jpg`, `naan.jpg`, `tikka.jpg`, `kebab.jpg`, `jamun.jpg`, `kulfi.jpg` |

## Customisation

| What to change | Where |
|---|---|
| Dishes and prices | `dishes` array in `script.js` |
| Colours | `:root` variables in `style.css` |
| Name, hours and contact details | `index.html` |
| Thali special | `index.html` (displayed price and `data-price`) |

## Limitations

This is a front-end demo.

- Orders are not sent anywhere and are cleared on page refresh.
- Table bookings are not submitted or saved.
- Contact details, menu and prices are sample content.

A backend or third-party service is needed for real orders and bookings.
