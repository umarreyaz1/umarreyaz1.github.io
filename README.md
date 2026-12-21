# umarreyaz1.github.io

Portfolio website of Umar Riyaz, Emergency Staff Nurse, hosted on GitHub Pages.

**Live site:** https://umarreyaz1.github.io

## Editing

Plain HTML/CSS/JS, so there's no build step. To preview, open `index.html` in a browser.

| What | Where |
|---|---|
| All text (search for `EDIT:`) | `index.html` |
| Photos | Put your photos in `images/` (e.g. `profile.jpg`, `portrait.jpg`), then change `images/profile.svg` / `images/portrait.svg` in `index.html` to the new names |
| Contact form email | `CONTACT_EMAIL` at the top of `script.js` |
| Colors | `:root` at the top of `style.css` |

Sections, in order: Hero → About → What I Do → My Approach → Experience & Education → Kind Words → Contact → FAQ → Call to action → Footer.

The contact form opens the visitor's email app with the message filled in, since GitHub Pages has no server.

## Publishing changes

```bash
git add .
git commit -m "Update portfolio"
git push
```

GitHub Pages updates the live site within a minute or two.
