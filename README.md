# wrayx-site
The home page for wrayx.uk and the static project pages under it. Plain HTML and CSS: no build step, no JavaScript.

- `public/` is the whole site, served from the root of the domain.
- `public/open-bookshelf/` is a copy. Edit it in the open-bookshelf repository, then run `./sync.sh` and commit.
- `public/404.html` is what an unknown address shows.

Preview: `python3 -m http.server 8797 --bind 127.0.0.1 --directory public`

Hosted as static assets on Cloudflare Workers. `wrangler.jsonc` says what to serve; a push to `main` deploys it with `npx wrangler deploy`, and there is no build command.

A project with a server of its own gets a subdomain, as targets.wrayx.uk has, and a section on the home page.
