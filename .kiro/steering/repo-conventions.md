# Repo conventions

This repo is the GitHub Pages user site `i3rkhn.github.io` plus a collection of projects.

- The portfolio is an Astro project in `site/`. GitHub Actions builds `site/` and publishes `site/dist`.
- The Pages source must be set to GitHub Actions in repo settings.
- Portfolio assets live in `site/public/` (static files) and `site/src/` (styles, components, data). Do not put project code there.
- Each project lives in its own folder under `projects/` and is self-contained, with its own dependencies and README.
- Every project needs an entry in `site/src/data/projects.json`, the single source for the project list.
- Start new projects from `projects/_template/`. Steps are in `docs/adding-a-project.md`.
- The default branch is `master` and is published live. Work on a branch and open a pull request.
