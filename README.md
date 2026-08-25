# termux-portfolio

Portfolio for Pastalikek65 — built on Termux, no build step.

- **Stack:** Single `index.html` + `app.js` + Tailwind CDN, fetches `https://api.github.com/users/Pastalikek65/repos` client-side, sorts/filters in browser.
- **Why no Next.js:** `next build` needs 100MB+ node_modules and 20s on phone — this is 3 files, 0 build, <10KB.
- **Deploy:** Push `main` → GitHub Pages (Settings → Pages → Branch: main / root). Or `gh-pages` branch.
- **Dev:** `python3 -m http.server 8000` then open `http://localhost:8000`

## Local

```bash
git clone https://github.com/Pastalikek65/termux-portfolio.git
cd termux-portfolio
python3 -m http.server 8000
# http://localhost:8000
```

## License

MIT
