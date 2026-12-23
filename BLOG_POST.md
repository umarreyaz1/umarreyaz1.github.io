# Blog post instructions

This file has two parts:
- **Part 1, for you:** how to hand over a new blog post.
- **Part 2, for Claude:** the exact steps to follow to publish it.

---

## Part 1: For you (how to give a post)

1. **Write the post** anywhere: a note on your phone, a document, or straight into the chat. Rough notes are fine too.
2. **Photos (optional):** copy them into the **`uploads/`** folder, the same as for the gallery. Say which one is the **cover** (the big photo at the top).
3. **Tell Claude:** *"Follow BLOG_POST.md and publish this post"*, and paste:

```
Title:   My first week in the emergency room
Date:    23.12.2026            (optional: today is used if empty)
Cover:   IMG_2041.jpg          (optional)
Photos:  IMG_2055.jpg - Caption for this photo   (optional, one per line)
Text:
...your post...
```

If you send **rough notes** instead of a finished post, Claude writes a draft in your voice and shows it to you. Nothing goes live until you say it's OK.

**Other things you can ask for:**
- *"Fix a typo in the post about …"* or *"Change the title of …"*
- *"Remove the post about …"* deletes it from the site.

**Patient privacy (important for a nurse):** never include a patient's name, initials, bed or file number, or details that together could identify someone (for example an exact date plus a rare condition plus the ward). Talk about what you learned, not about who the patient was. Don't name colleagues without asking them, and follow your hospital's social media rules. Claude checks every post and photo for this before publishing.

---

## Part 2: For Claude (follow these steps exactly)

**Context:** the blog is built by Jekyll on GitHub Pages. Each post is one Markdown file in `_posts/`. The blog page (`blog/index.html`) lists them newest first, and each post gets the address `/blog/<slug>/`. Layouts are in `_layouts/` (`default.html`, `post.html`); `_includes/` holds copies of the home page's icon sprite, nav and footer. Styles are in `blog.css`, the script in `blog.js`. The home page (`index.html`) is plain HTML and is not touched by Jekyll. Live blog: https://umarreyaz1.github.io/blog/

### Step 1: Collect the input
- Get the title, the date (default: today), the text, and any photos and captions. Match each photo to a file in `uploads/`.
- If something is missing or unclear (for example a photo that isn't in `uploads/`), say so in the report. Don't guess.

### Step 2: Privacy check (required)
- **Text:** look for patient names or initials, bed, file or ID numbers, exact ages with conditions, exact dates of specific cases, and anything else that could identify a patient. Also look for confidential hospital information and named criticism of colleagues or employers.
- **Photos:** open each one with the Read tool and apply the rules in PHOTO_UPLOAD.md, Step 2. Graphic photos (open surgery, blood) don't go in blog posts; suggest adding them to the gallery with `sensitive: true` instead.
- If anything needs changing, propose the edit and wait for the user's OK.

### Step 3: Text
- **A finished post:** keep the user's words and voice. Fix only spelling, grammar and punctuation. You may break long text into paragraphs and add `##` headings.
- **Rough notes:** draft the post in the first person using only the facts the user gave. Never invent patients, events, numbers or achievements. **Show the draft and wait for approval** before publishing.
- Write a `description`: 1 to 2 sentences, under 160 characters. It shows on the blog page.
- Check dates and workplaces against the Experience section of `index.html`, and tell the user about any clash.

### Step 4: Photos
Process every photo with the same script as the gallery. Never copy originals directly:
```bash
python3 -I _tools/process_photo.py "uploads/IMG_2041.jpg" blog-<slug>-1.jpg
```
- Cover photo: set `cover:` and `cover_alt:` in the front matter (see the template below).
- Photo inside the text, with a caption:
  ```html
  <figure>
    <img src="/photos/blog-<slug>-2.jpg" alt="Short description of the photo" />
    <figcaption>The user's caption.</figcaption>
  </figure>
  ```

### Step 5: Create the post file
File name: `_posts/YYYY-MM-DD-<slug>.md`. The slug is 3 to 6 lowercase words joined with hyphens, taken from the title, for example `_posts/2026-12-23-my-first-week-in-the-er.md`. The date must not be in the future, because Jekyll skips future posts.

```markdown
---
title: "My first week in the emergency room"
date: 2026-12-23
description: "One or two sentences shown on the blog page."
cover: /photos/blog-my-first-week-in-the-er-1.jpg
cover_alt: "Short description of the cover photo"
tags: [Teamwork, EmergencyCare]
---

First paragraph...

## A heading

More text...
```
- Leave out `cover` and `cover_alt` if there's no cover photo. The card then shows a plain teal tile.
- `tags` is optional: hashtags from the user's text go here, without the `#`. They show as small tags at the end of the post. Remove the hashtag line from the text itself.
- A single line break inside a paragraph is kept as a line break (`hard_wrap` in `_config.yml`), so short lines like a poem stay as written. Leave a blank line between paragraphs.
- Put the title in double quotes. If the title itself contains `"`, use `\"`.
- **First real post only:** delete the sample post: `git rm _posts/2026-12-23-sample-post.md`.
- **Editing a post:** change its file. Renaming the file changes the post's address, so avoid that.
- **Removing a post:** `git rm` its file, plus any of its `blog-<slug>-*.jpg` photos that nothing else uses.

### Step 6: Build and check it before publishing
Build with the same Jekyll that GitHub Pages uses, into a **new** folder each time (the container's files can't be deleted afterwards), then serve and screenshot it:
```bash
OUT=<scratchpad>/site-$(date +%s); mkdir -p $OUT
docker run --rm -v "$PWD":/srv/jekyll:ro -v $OUT:/out jekyll/jekyll:pages jekyll build --source /srv/jekyll --destination /out
python3 -m http.server 8765 --bind 127.0.0.1 --directory $OUT     # run in the background
google-chrome --headless=new --disable-gpu --no-sandbox --hide-scrollbars --force-prefers-reduced-motion \
  --user-data-dir=<scratchpad>/chrome-check --virtual-time-budget=6000 --window-size=1440,3000 \
  --screenshot=<scratchpad>/post.png http://127.0.0.1:8765/blog/<slug>/
```
- The build must finish with no errors.
- Look at both `/blog/` and the post: title, date, cover, text and photos must all show, styled like the rest of the site.
- Stop the `http.server` you started when you're done.

### Step 7: Publish
```bash
git add _posts/ photos/
git commit -m "Blog: <title>"
git push
```
- Only commit `_posts/` and `photos/`, plus layout files if you deliberately changed them. Never commit anything from `uploads/`.
- Pushing works the same way as in PHOTO_UPLOAD.md, Step 7 (this repo pushes as **umarreyaz1**).

### Step 8: Confirm it's live
- Wait until `gh api repos/umarreyaz1/umarreyaz1.github.io/pages/builds/latest --jq '.status + " " + .commit'` shows `built` with the new commit. If it shows `errored`, read the build error, fix it and push again.
- `curl` `https://umarreyaz1.github.io/blog/<slug>/?v=$RANDOM` and check for HTTP 200 and the post title. Check that the post appears on `/blog/` too.

### Step 9: Tidy up and report
- Move the processed originals from `uploads/` into `uploads/done/`.
- Report back with the post's link, any privacy edits or date clashes, and a reminder to press **Ctrl + Shift + R** if the old version still shows.
