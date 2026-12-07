# yoan — portfolio site

Plain HTML/CSS/JS, no build step. Hosted on Cloudflare Pages (free).

To preview it, just double-click `index.html`. All links are relative, so it works straight from your computer as well as once it's deployed.

## What's where

- `index.html`: landing page (the dictionary entry)
- `about.html`, `contact.html`
- `work/index.html`: project list
- `work/<project>.html`: one page per project
- `styles.css`, `site.js`: shared styles and scripts
- `images/<project>/`: project images (see below)
- `audio/`: optional pronunciation clip

## Before you launch

1. **Email:** in `contact.html`, replace both `YOUR@EMAIL.COM`.
2. **Project images:** drop JPGs into each `images/<project>/` folder with these names:
   - `hero.jpg`: big image at the top
   - `1.jpg`, `2.jpg`: the two side-by-side images
   - `3.jpg`: the wide image at the bottom

   A missing image just shows as a tinted box, so you can add them one at a time. Keep each one around 2000px wide and under ~500 KB.
3. **Pronunciation (optional):** record yourself saying your name and save it as `audio/yoan.mp3`. The speaker button plays it.

## Deploy (one time, ~10 min)

Easiest is from GitHub, so every push redeploys. (You can also just drag the folder into Cloudflare Pages.)

1. Make a new GitHub repo and push this folder to it (GitHub Desktop is easiest).
2. In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**, then pick the repo.
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: `/`
3. **Custom domain:** **Custom domains → Set up a domain**. For a bare domain (e.g. `yoan.ca`), Cloudflare will ask you to switch the domain's nameservers to Cloudflare at your registrar. It's free.

After that, every push to GitHub redeploys the site automatically.

## Editing

- Copy: edit the HTML directly.
- Add a project: copy one of the files in `work/`, change the text, add a row to `work/index.html`, and update the "next" links so they still loop through every project.
- Keep links relative (`about.html`, `../styles.css`), not starting with `/`, so local previews keep working.
- Colours: the variables at the top of `styles.css`.
