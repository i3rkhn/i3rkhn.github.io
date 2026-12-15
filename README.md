# i3rkhn.github.io

Portfolio site and project collection. Live at https://i3rkhn.github.io.

```
site/             Astro portfolio site (built and published by GitHub Actions)
projects/         One self-contained folder per project (source code)
docs/             Repo-wide notes
.github/          Deploy workflow
.kiro/            Kiro config (steering, hooks, skills, agents, specs)
```

The site is published by `.github/workflows/deploy.yml` on every push to `master`.
Requires **Settings > Pages > Source: GitHub Actions**.

Local development: `cd site && npm install && npm run dev`.

See [docs/adding-a-project.md](docs/adding-a-project.md) to add a project.
