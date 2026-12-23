# Photo upload instructions

This file has two parts:
- **Part 1, for you:** how to hand over new photos.
- **Part 2, for Claude:** the exact steps to follow to publish them.

---

## Part 1: For you (how to give photos)

1. **Copy the photos** into the **`uploads/`** folder in this project.
   - Any format is fine: `.jpg`, `.png`, `.webp`, or iPhone `.heic`.
   - Don't rename them, and don't resize them. Claude does that.
   - `uploads/` is never published, so the originals stay private.
2. **Tell Claude:** *"Follow PHOTO_UPLOAD.md and upload the photos in uploads/"*, and paste a list like this:

```
| File         | Group                          | Caption (optional)                               |
|--------------|--------------------------------|--------------------------------------------------|
| IMG_2041.jpg | North End Hospital (ER)        | Ready for a night shift in the ER, 2025          |
| IMG_2055.jpg | SDH Sopore (Operation Theatre) | Preparing the theatre before a surgery, 2024     |
| IMG_1180.jpg | COVID-19 Sampling              |                                                  |
```

**Group** must be one of these names. It shows as a small label above the caption:

| Group name | Use for |
|---|---|
| `North End Hospital (ER)` | Current job: Emergency Room |
| `SDH Sopore (Operation Theatre)` | Operation Theatre work at SDH Sopore |
| `SDH Sopore (ICU)` | ICU work at SDH Sopore |
| `SDH Sopore (General Nursing)` | General nursing at SDH Sopore (2018–19) |
| `Maqbool Memorial Hospital` | Staff nurse, Palhallan |
| `COVID-19 Sampling` | COVID-19 sampling in-charge work |
| `Training & Events` | Courses, workshops, certificates, ceremonies |

**Caption** (optional): use *what + where + when*. If you leave it empty, Claude drafts one and asks you to approve it before publishing.

**Other things you can ask for in the same message:**
- *"Put IMG_2041 first"* changes the order. New photos go at the top by default.
- *"Use IMG_3001 as my profile photo"* (the round photo at the top) or *"…as my About photo"*.
- *"Remove the photo of …"* deletes a photo from the site.

**Privacy (important for a nurse):** don't hand over photos showing patients' faces, names, wristbands, charts or monitor screens with patient details. Ask colleagues before using photos of them. Claude checks every photo and won't publish ones that break these rules.

---

## Part 2: For Claude (follow these steps exactly)

**Context:** this is a static GitHub Pages site. Photos live in `photos/`. The gallery is driven only by the `GALLERY` list in `photos.js`; never edit `index.html` to add photos. `uploads/` is git-ignored and is the inbox. Live site: https://umarreyaz1.github.io

### Step 1: Collect the input
- List the files in `uploads/`, ignoring `uploads/done/` and `uploads/README.md`. Match each file to the user's list.
- If a listed file is missing, or a file has no list entry, say so in the final report. Don't guess its group.
- If a group isn't one of the names in Part 1, ask the user which group to use. Only add a new group if the user names a new workplace, and then add it to both lists (Part 1 here and the comment in `photos.js`), spelled the same way.

### Step 2: Look at every photo before anything else (required)
Open each photo with the Read tool and view it. Publishing distributes it, so never publish a photo you haven't seen.

**Do not publish** a photo that shows any of these:
- An identifiable patient: face, name, wristband, or a child who is a patient.
- Patient records, charts, prescriptions, or monitor or computer screens with patient details.
- ID documents or numbers (QID, Prometric, DataFlow, passport, badges with readable numbers).
- Anyone in distress or partly undressed, or anything that would embarrass the hospital.

If the problem is near an edge and a crop would remove it, propose the crop and wait for the user's OK. Otherwise skip the photo and explain why in the report.

Also check:
- **Graphic but allowed:** surgery in progress, open wounds or blood (with no patient identifiable). Publish these with `sensitive: true,` in their `GALLERY` line, so they show blurred behind a "Sensitive content" warning with **View photo** and **Hide** buttons. Mention which ones you flagged in the report.
- **Orientation:** landscape works best, because gallery cards crop to 4:3. Mention any portrait photos (they're still OK, they just show cropped).
- **Duplicates:** compare against photos already in `photos/` and flag near-identical shots.

### Step 3: Captions
- Use the user's caption as written. Only fix obvious typos, and keep the user's spelling of names.
- If the caption is empty, draft one (what + where + when) of 15 words or fewer, using only facts from the user's list (group, any date) and what's clearly visible. Never invent names, dates, procedures or achievements.
- **Drafted captions need the user's OK before publishing.** Show them all together and wait for a reply.

### Step 4: Process each photo
Pick a file name in the form `<group-slug>-<2-4 words>-<year if known>.jpg`, lowercase with hyphens. Examples: `er-night-shift-2025.jpg`, `sopore-ot-preparation-2024.jpg`. Make sure the name isn't already taken in `photos/`. Then run:

```bash
python3 -I _tools/process_photo.py "uploads/IMG_2041.jpg" er-night-shift-2025.jpg
```

The script rotates the photo upright, resizes it to at most 1600px, saves it as JPG in `photos/`, and **removes all metadata, including GPS location**. Never copy an original straight into `photos/`. Always use the script.

### Step 5: Update `photos.js`
- Add one line per photo to the top of `GALLERY`, unless the user asked for a different order:
  `{ photo: "er-night-shift-2025.jpg", group: "North End Hospital (ER)", caption: "Ready for a night shift in the ER, 2025." },`
- **First real upload only:** remove the sample line (`sample-photo.jpg`), and run `git rm photos/sample-photo.jpg`.
- **Profile photo request:** crop a square from the processed photo with the top of the head 2px below the top edge, face centred, about 600px. Save it as `photos/umar-profile.jpg`.
- **About photo request:** crop to 4:5 (head to waist) and save it as `photos/umar-portrait.jpg`.
- **Removing a photo:** delete its line from `GALLERY` and `git rm` its file.
- Run `node --check photos.js`. It must pass.

### Step 6: Check it before publishing
Screenshot the local page with headless Chrome and look at the gallery:
```bash
google-chrome --headless=new --disable-gpu --no-sandbox --hide-scrollbars --force-prefers-reduced-motion \
  --user-data-dir=<scratchpad>/chrome-check --window-size=1440,6000 --virtual-time-budget=6000 \
  --enable-logging=stderr --v=0 --screenshot=<scratchpad>/check.png "file://$PWD/index.html" 2>&1 | grep CONSOLE
```
- There must be no `Photo not found` warnings in the console output.
- The new photos must appear in the one-row carousel with their group label and caption. With more photos than fit in one view, the arrows show up and the counter reads e.g. "1–3 of 7".

### Step 7: Publish
```bash
git add photos.js photos/
git commit -m "Add N gallery photos"
git push
```
- Only commit `photos.js` and files in `photos/`. Never commit anything from `uploads/`, and never commit the CV PDF.
- **Pushing:** this repo pushes as **umarreyaz1** through its own credential helper in `.git/config`, which calls `gh auth token --user umarreyaz1`. Don't change the global git config.
- If the push fails with 403 or an authentication error, ask the user to run `! gh auth login --hostname github.com --git-protocol https --web` and sign in as **umarreyaz1** in a private window. Then run `gh auth switch --hostname github.com --user kashif003` so their own account stays the default, and push again.

### Step 8: Confirm it's live
- Wait until `gh api repos/umarreyaz1/umarreyaz1.github.io/pages/builds/latest --jq '.status + " " + .commit'` shows `built` with the new commit.
- `curl` each new photo URL (`https://umarreyaz1.github.io/photos/<name>.jpg?v=$RANDOM`) and check for HTTP 200.

### Step 9: Tidy up and report
- Move the processed originals from `uploads/` into `uploads/done/`, so the inbox is empty for next time.
- Report back with:
  - a table of the published photos (file, group, caption);
  - any photos skipped and why;
  - the live link, https://umarreyaz1.github.io;
  - a reminder to press **Ctrl + Shift + R** if the old version still shows.
