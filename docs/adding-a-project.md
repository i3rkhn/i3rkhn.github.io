# Adding a project

1. Copy `projects/_template/` to `projects/<project-name>/`.
2. Put everything the project needs inside that folder, including its own `package.json` if it has one.
3. Add an entry to `site/src/data/projects.json` (id, title, description, type, url, source, image).
4. Put the project's thumbnail in `site/public/images/projects/` and set `image` to `/images/projects/<file>`.
5. Open a pull request. Merging to `master` builds and publishes the site.

## Project types

- `static`: plain HTML/CSS/JS. Copy the built files into `site/public/projects/<project-name>/` to serve them at `https://i3rkhn.github.io/projects/<project-name>/`.
- `node-server`: needs a server (for example Render or Fly.io). Set `url` to the deployed address.

## Site structure

- `site/src/pages/`: pages. `index.astro` is the landing page.
- `site/src/components/`: reusable pieces such as `ProjectCard.astro`.
- `site/src/layouts/`: page shell.
- `site/src/styles/`: CSS.
- `site/public/`: files copied as-is (favicon, images, fonts, plain JS).
