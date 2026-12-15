# Portfolio console preview

This is Pascal Rhee’s separate React/Vite portfolio preview, forked from [Tobias Echenique’s portfolio](https://github.com/tobieche110/wii-portfolio) under its [MIT license](LICENSE). The app retains the upstream four-column desktop grid, tile height, striped backgrounds, hover borders, and local clock. The preview uses two columns on phones and has original placeholder artwork, controls, and sounds.

## Development

Use Node 22.19 or later.

    npm ci
    npm run dev

The menu opens at / and /main-menu. Edit the tiles and sample copy in src/portfolio.js. To replace a placeholder with your own image, put it in public/portfolio and set the channel’s image.src and image.alt. Sound starts muted in each new session. The menu control enables it for the rest of that session.

Run npm run lint, npm run build, and npm audit --audit-level=high before publishing a preview. This branch is for preview. The live portfolio has its own release workflow.
