# R. Kritika: resume site

```sh
npm install
npm run dev
npm run build
```

## Editing content
Everything on the page is in `src/data/resume.js`.

- **Screenshots:** put the image in `public/`, then set `screenshot: '/your-image.png'`.
- **Project links:** add `{ label: 'Live demo', url: '...' }` to a project's `links`.
- **Resume PDF:** replace `public/R_Kritika_Resume.pdf`. Remove your phone number first: this file is publicly downloadable.

## Deploy on Vercel
Push to a Git repository and import it in Vercel, or run `npx vercel`. No environment variables needed.
