# EECS Portfolio (Next.js)

Black/white + cyber-yellow portfolio site. Fast, phone-first, and easy to edit.

## What to edit (you rarely need to touch anything else)

| To change... | Edit this |
|---|---|
| Name, tagline, intro, links, About text, skills | `src/site.config.js` |
| A project's write-up, photos, math | `content/projects/0X-name.md` |
| Add a new project | Copy `content/projects/_TEMPLATE.md` (instructions inside) |
| Colors / fonts / spacing | Top of `src/app/globals.css` ("Design tokens") |
| Photos | Put them in `public/images/projects/<project>/` |

### Writing a project page
- The block between the `---` lines at the top is the project info (title, skills, cover photo, filter categories...).
- Every `## Heading` becomes a section **and** an item in the sticky side menu.
- Images: `![Caption](/images/projects/drone/frame.jpg)`. The caption appears under the image.
- Spot for an image you don't have yet: `![Caption]()` (empty link) shows a placeholder box.
- Math, same as Overleaf: `$V = IR$` inline, or on its own lines:
  ```
  $$
  f_c = \frac{1}{2\pi RC}
  $$
  ```
- Hide a project without deleting it: `draft: true`.

**Photo tip:** export photos as `.jpg` around 2000 px wide. On Vercel the site automatically makes small versions for phones.

## Run it on your computer (optional, but nice for previewing)
1. Install Node.js (LTS) from nodejs.org
2. In a terminal, inside this folder:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:3000. Changes you save show up instantly.

## Deploy to Vercel (free)
1. **Put this code on GitHub.** Easiest: create a new repository on github.com, then "uploading an existing file" and drag in everything in this folder.
   - Don't upload `node_modules` or `.next` if you ran it locally.
   - To reuse your current portfolio repo instead, delete its old files and upload these.
2. Go to **vercel.com**, then **Sign up with GitHub**.
3. **Add New… → Project**, pick your repo, and click **Deploy**. Vercel detects Next.js automatically, so there's nothing to configure.
4. In about a minute you get a live link like `your-repo.vercel.app`. Put that URL in `url:` in `src/site.config.js`.

From then on, **every change you commit on GitHub redeploys the site automatically.** You can edit `.md` files right on github.com with the pencil icon.

Custom domain later: Vercel project → Settings → Domains.

## Prefer to stay on GitHub Pages?
That works too. The site can build to plain HTML:
```
GITHUB_PAGES=true BASE_PATH=/your-repo-name npm run build
```
Then publish the `out/` folder. If your site is at `username.github.io` (no repo name in the URL), leave out `BASE_PATH`. With this option, photos aren't automatically resized.

## Why it's fast
- Every page is pre-built into HTML when you deploy. Nothing is computed when someone visits.
- Math is rendered at build time, so visitors don't download a math engine.
- Only three small interactive pieces run JavaScript: the filters, the section menu highlight, and the fade-ins.
- Images load only when scrolled near, and phones get smaller versions.
- Animations only use `opacity`/`transform` (GPU-friendly). No blur effects. Hover effects are off on touchscreens. "Reduce motion" phone settings are respected.

## File map
```
content/projects/      ← your project write-ups (.md)
public/images/         ← your photos
src/site.config.js     ← your name, links, about
src/app/globals.css    ← all styling
src/app/page.js        ← home page layout
src/app/projects/[slug]/page.js ← project page template
src/components/        ← header, footer, grid, filters, section menu
src/lib/projects.js    ← turns the .md files into pages
```
