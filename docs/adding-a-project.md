# Adding a project

1. Copy `projects/_template/` to `projects/<project-name>/`.
2. Put everything the project needs inside that folder, including its own `package.json` if it has one.
3. Add the project to the "Selected work" section of `site/index.html`.
4. Open a pull request. Merging to `master` publishes the site.

## Project types

- Static (plain HTML/CSS/JS): copy the built files into `site/projects/<project-name>/`. They are served at `https://i3rkhn.github.io/projects/<project-name>/`.
- Needs a server (for example Node): host it on Render or Fly.io and link to its URL from `site/index.html`.
