# i3rkhn.github.io

Portfolio site and project collection. Live at https://i3rkhn.github.io.

```
site/             The published portfolio (plain HTML/CSS). Served as-is.
site-astro/       Unpublished Astro version, kept for a possible later move
projects/         One self-contained folder per project (source code)
docs/             Repo-wide notes
.github/          Deploy workflow
.kiro/            Kiro config (steering, hooks, skills, agents, specs)
```

Every push to `master` publishes the contents of `site/` (see `.github/workflows/deploy.yml`).
Requires **Settings > Pages > Source: GitHub Actions**.

To preview locally, open `site/index.html` in a browser.

See [docs/adding-a-project.md](docs/adding-a-project.md) to add a project.
