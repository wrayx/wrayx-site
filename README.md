# wrayx-site
The home page for wrayx.uk and the static project pages under it. Plain HTML and CSS: no build step, no JavaScript.

- `public/` is the whole site, served from the root of the domain.
- `public/open-bookshelf/` is a copy. Edit it in the open-bookshelf repository, then run `./sync.sh` and commit.
- `public/404.html` matters: without it Cloudflare Pages answers every unknown address with the home page.

Preview: `python3 -m http.server 8797 --bind 127.0.0.1 --directory public`

Cloudflare Pages settings: no framework, no build command, output directory `public`.

A project with a server of its own gets a subdomain, as targets.wrayx.uk has, and a section on the home page.
