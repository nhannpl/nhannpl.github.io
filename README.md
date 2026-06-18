This is a static [Next.js](https://nextjs.org) portfolio that is configured to deploy to GitHub Pages for free.

## Getting Started

Install dependencies and run the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can edit the homepage in `src/app/page.tsx` and the portfolio content in `src/core/constants.ts`.

## Build

```bash
npm run build
```

The production build exports a fully static site into `out/`, which is what GitHub Pages publishes.

## Deploy to GitHub Pages

1. Push this project to a GitHub repository.
2. If the repository is on GitHub Free, make sure the repository is public.
3. In GitHub, open `Settings` → `Pages`.
4. Set `Source` to `GitHub Actions`.
5. Push to `main` or `master`.

The workflow in `.github/workflows/deploy-pages.yml` builds the site and publishes `out/` automatically.

For a project repository, the site will publish under `https://<your-user>.github.io/<repo>/`.
For a user repository named `<your-user>.github.io`, it will publish at the domain root.

## Notes

- `next.config.ts` applies the correct `basePath` automatically during GitHub Actions builds.
- The site uses static export mode, so it works on GitHub Pages without a Node.js server.
- External Google font fetching was removed so builds do not depend on font network access.
