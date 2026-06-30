# Vaishnavi Multispecialty Hospital — Website

A static one-page website for Vaishnavi Multispecialty Hospital, Gaya, Bihar — a 24×7 emergency, trauma, and multispecialty care hospital.

## File structure

```
.
├── index.html      # Page markup
├── style.css       # All styling
├── script.js       # Small progressive-enhancement scripts (active nav state, smooth scroll)
├── assets/         # Images go here (currently empty — add photos as needed)
└── README.md
```

## Running locally

No build step required. Either:

- Open `index.html` directly in a browser, or
- Serve the folder locally, e.g.:
  ```bash
  python3 -m http.server 8000
  ```
  then visit `http://localhost:8000`

## Deploying on GitHub Pages

1. Push these files to a GitHub repository (root of the repo, or a `/docs` folder).
2. Go to **Settings → Pages** in the repo.
3. Set the source branch (e.g. `main`) and folder (`/` or `/docs`).
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

## Content sources & disclaimer

Hospital details (address, phone number, hours, departments, facilities) were compiled from publicly available listings on Google, Justdial, and similar directories. These may be out of date or inaccurate — **verify directly with the hospital before publishing or relying on this information**, especially the phone number and emergency contact details.

- Address: New Godown, Tootwari Road, Murarpur, Near Devi Sthan Temple, Gaya, Bihar 823001
- Phone: +91 97985 04522

## Customizing

- Colors, type, and layout tokens are defined as CSS custom properties at the top of `style.css` (`:root`).
- Add real hospital photos to `assets/` and reference them in `index.html` (e.g. in the hero section or a gallery) to replace the current text-only design.
- Update copy directly in `index.html` — content is plain HTML, no templating system.

## License

No license specified. Add one if you plan to make this repository public and reusable.
