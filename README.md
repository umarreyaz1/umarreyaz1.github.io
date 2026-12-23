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
| `GALLERY` | The "Moments along the way" photo wall. One line per photo: file name, workplace group, short description. All photos sit in one row and visitors slide through them with the arrows. Visitors can click a photo to see it full-size. |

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

## Blog

The blog lives at https://umarreyaz1.github.io/blog/. Each post is one Markdown file in `_posts/`, named `YYYY-MM-DD-title.md`. GitHub Pages turns it into a page automatically and lists it on the blog, newest first.

> **Easiest:** send Claude the post (and any photos in `uploads/`) and ask it to *"follow BLOG_POST.md"*. See [BLOG_POST.md](BLOG_POST.md), which also has the file template.

| What | Where |
|---|---|
| Posts | `_posts/` |
| Blog page (the list of posts) | `blog/index.html` |
| Page layouts | `_layouts/default.html`, `_layouts/post.html` |
| Nav, footer and icons for blog pages | `_includes/`: copies of the ones in `index.html`. If you change the nav or footer in `index.html`, change these too. |
| Blog styles and script | `blog.css`, `blog.js` |

## Editing text

| What | Where |
|---|---|
| All text (search for `EDIT:`) | `index.html` |
| Contact form email | `CONTACT_EMAIL` at the top of `script.js` |
| Colors | `:root` at the top of `style.css` |

Home page sections, in order: Hero → About → What I Do → Gallery → Experience & Education → Contact → Footer. The nav also links to the Blog page.

Private (never published): `uploads/` (photo inbox) and the CV PDF are git-ignored; `README.md`, `PHOTO_UPLOAD.md`, `BLOG_POST.md` and `_tools/` are excluded from the website by `_config.yml`.

To preview the home page locally, open `index.html` in a browser. The blog needs a Jekyll build to preview (see BLOG_POST.md, Step 6).
