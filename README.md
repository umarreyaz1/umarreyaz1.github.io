# umarreyaz1.github.io

Portfolio website of Umar Riyaz, Emergency Staff Nurse, hosted on GitHub Pages.

**Live site:** https://umarreyaz1.github.io

## Adding photos (the easy way)

> **Easiest:** drop photos into `uploads/` and ask Claude to *"follow PHOTO_UPLOAD.md"*. See [PHOTO_UPLOAD.md](PHOTO_UPLOAD.md).

Or do it by hand:

All pictures are controlled by **one file, `photos.js`**. You never need to touch the HTML.

1. **Upload** the photo into the **`photos/`** folder.
2. **Add one line** to `photos.js`:
   ```js
   { photo: "night-shift-team.jpg", group: "North End Hospital (ER)", caption: "Our ED team after a busy night shift." },
   ```
3. **Commit** the change. The site updates in about a minute.

`photos.js` controls three things:

| Setting | What it is |
|---|---|
| `MAIN_PHOTOS.profile` | Round photo at the top of the page (and the logo). Use a square photo. |
| `MAIN_PHOTOS.about` | Tall photo next to "About Me". Use a portrait photo. |
| `GALLERY` | The "Moments along the way" photo wall. One line per photo: file name, workplace group, short description. With 2+ groups, filter buttons appear. 9 photos show first, then "Show more photos". Visitors can click a photo to see it full-size. |

Good to know:
- Use `.jpg`, `.jpeg`, `.png` or `.webp`. iPhone `.HEIC` photos won't display.
- File names are case-sensitive: `Team.JPG` is not the same as `team.jpg`.
- If a name is empty or mistyped, a placeholder shows instead of a broken image.
- Keep the quotes `" "` and the comma at the end of each gallery line.
- Delete all gallery lines to hide the gallery section completely.

### From the GitHub website (no terminal needed, works on a phone too)
1. Sign in as **umarreyaz1** and open the repository.
2. Open the `photos` folder → **Add file → Upload files** → drop your photo → **Commit changes**.
3. Open `photos.js` → click the **pencil** icon → add your line → **Commit changes**.

### From this computer
```bash
cp ~/Pictures/my-photo.jpg photos/
# edit photos.js, then:
git add . && git commit -m "Add photo" && git push
```

## Editing text

| What | Where |
|---|---|
| All text (search for `EDIT:`) | `index.html` |
| Contact form email | `CONTACT_EMAIL` at the top of `script.js` |
| Colors | `:root` at the top of `style.css` |

Sections, in order: Hero → About → What I Do → Gallery → Experience & Education → Contact → Footer.

Private (never published): `uploads/` (photo inbox) and the CV PDF are git-ignored; `README.md`, `PHOTO_UPLOAD.md` and `_tools/` are excluded from the website by `_config.yml`.

To preview locally, open `index.html` in a browser.
