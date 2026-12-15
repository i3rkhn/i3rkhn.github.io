# Repo conventions

This repo is the GitHub Pages site `i3rkhn.github.io` plus a collection of projects.

- `index.html` at the root is the portfolio home page.
- Portfolio assets live under `assets/` (`css/`, `js/`, `images/`, `fonts/`). Do not put project code there.
- Each project lives in its own folder under `projects/` and is self-contained, with its own dependencies and README.
- Every project must have an entry in `assets/js/projects.json`.
- Start new projects from `projects/_template/`. Steps are in `docs/adding-a-project.md`.
- The default branch is `master` and is published live. Work on a branch and open a pull request.
- The portfolio may later move to Astro or React. Keep `projects.json` as the single source for the project list.
