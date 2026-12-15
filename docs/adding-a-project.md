# Adding a project

1. Copy `projects/_template/` to `projects/<project-name>/`.
2. Put everything the project needs inside that folder, including its own `package.json` if it has one.
3. Add an entry to `assets/js/projects.json` (id, title, description, path, type, url, image).
4. Put the project's thumbnail in `assets/images/projects/`.
5. Open a pull request. Merging to `master` publishes the site.

## Project types

- `static`: plain HTML/CSS/JS. GitHub Pages serves it at `https://i3rkhn.github.io/projects/<project-name>/`.
- `node-server`: needs a server (for example Render or Fly.io). Set `url` to the deployed address.

## Moving the portfolio to Astro or React later

Move `assets/` into the framework's `public/` or `src/` folder. `projects.json` can be imported as-is. Nothing in `projects/` needs to change.
