# Bear Feature Image Generator

Generate [Bear Blog](https://bearblog.dev/)-style feature images (post cover images) in the browser. Static, zero dependencies, deployable to GitHub Pages or Cloudflare Pages.

![Bear Feature Image Generator](https://i.see.you/2026/03/05/Ix4r/20260305223300725.jpg)

## Features

- **Live preview**: Enter title, author, and more; see a 1200×630 preview on the right
- **Themes**: Classic, Dark, Warm, Accent, ʕ•ᴥ•ʔ Bear, Claritas, Claritas Dark
- **Optional elements**: Subtitle, date, logo/image URL
- **Custom CSS**: Target `.bg`, `.title`, `.author`, `.subtitle`, `.date`, `.bear-face`, `.logo` to override theme defaults
- **One-click download**: Export PNG (Open Graph size) for Bear post covers or social sharing

## Tech

- **HTML + CSS + Vanilla JS** only; no build step, no framework
- Preview is **SVG** (styles via inline CSS); export outputs **PNG**

## Project structure

```
Bear-blog-Feature-image/
  index.html   # Main page
  style.css    # Tool UI styles
  app.js       # Preview, export, theme logic
```

## Usage

### Local

Serve the project root with any static server, e.g.:

```bash
# Python 3
python3 -m http.server 8080

# or npx
npx serve .
```

Open `http://localhost:8080`, fill in the form, pick a theme, optionally add custom CSS, then click **Download image**.

### Deploy

**GitHub Pages**

1. Push the repo to GitHub.
2. Go to **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**, **Branch** to `main`, folder to **/ (root)**, and save.

**Cloudflare Pages**

1. Connect this GitHub repo in Cloudflare Pages.
2. Leave **Build command** empty; set **Output directory** to `/`.
3. Use the generated URL after deploy.

## Custom CSS example

```css
.title { font-size: 64px; fill: #111; }
.author { font-size: 20px; fill: #666; }
.bear-face { font-size: 56px; }
```

## License

MIT
