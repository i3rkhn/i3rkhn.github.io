# Repo conventions

This repo is the GitHub Pages user site `i3rkhn.github.io` plus a collection of projects.

- The published portfolio is plain HTML/CSS in `site/`. GitHub Actions uploads `site/` as-is, with no build step.
- Pages source must be set to GitHub Actions in repo settings.
- `site/assets/` holds logos, icons and documents (CV, certificates) for the portfolio. Do not put project code there.
- `site-astro/` is an unpublished Astro version. It is not deployed. Do not edit it unless asked to migrate.
- Each project lives in its own folder under `projects/` and is self-contained, with its own dependencies and README.
- The default branch is `master` and is published live. Work on a branch and open a pull request.
