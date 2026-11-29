# HB Gift Sales

Responsive marketing website for HB Gift Sales, built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

Vite writes the production-ready static site to `dist/`.

## Update business details and content

- Edit `src/config.js` to update the company name, legal name, email, phone, WhatsApp number and catalog URL. Phone and WhatsApp interfaces appear only when their values are set.
- Replace `public/hb-gift-sales-logo.jpeg` to update the supplied company logo.
- Edit product categories in `src/data/categories.js` and seasonal occasions in `src/data/occasions.js`.
- Edit navigation, trust points, branding methods and ordering steps in `src/data/content.js`.
- Main page sections are assembled in `src/App.jsx`; reusable UI is in `src/components/`.

## Deploy

- **Netlify:** Create a new site from the project directory. Set the build command to `npm run build` and publish directory to `dist`.
- **Vercel:** Import the project. Use the Vite preset, build command `npm run build` and output directory `dist`.
- **cPanel:** Run `npm run build`, then upload the contents of `dist/` to the desired document root (commonly `public_html/`). For client-side routes, configure the host to serve `index.html` as the fallback; this single-page site uses in-page anchors.
