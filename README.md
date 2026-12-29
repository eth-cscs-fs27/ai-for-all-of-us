# ai-for-all-of-us

Website of the workshop "AI for All of Us", ETH Zürich for CSCS, Monday 22 February 2027:
https://eth-cscs-fs27.github.io/ai-for-all-of-us/

One page, Vite, React and TypeScript. Everything it shows stands in `src/data/workshop.ts`. The material in `public/`
is copied from the private repository with `scripts/copy-materials.sh`.

```bash
npm install
npm run dev      # local preview
npm run build    # type check and build
```

A push to `main` publishes the page through GitHub Actions in one or two minutes.
