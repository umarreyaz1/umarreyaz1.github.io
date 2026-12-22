/* =====================================================================
   PHOTOS: the only file you need to edit to change pictures on the site.

   HOW TO ADD A PHOTO
   1. Upload the photo into the  photos/  folder.
      Use .jpg, .jpeg, .png or .webp (iPhone .HEIC photos won't show).
      Names are case-sensitive: "Team.JPG" is not the same as "team.jpg".
   2. Type the file name below, inside the quotes.
   3. Save, then commit & push (or click "Commit changes" on github.com).

   RULES THAT KEEP IT WORKING
   - Keep the quotes " " around every name and description.
   - Keep the comma at the end of each line in the gallery list.
   - If a photo name is wrong or empty, a placeholder is shown instead.
   ===================================================================== */


// ---------- MAIN PHOTOS ----------
// Leave a name empty ("") to show the placeholder.
const MAIN_PHOTOS = {
  profile: "umar-profile.jpg",   // round photo at the top of the page (square photo, face centered). e.g. "umar.jpg"
  about:   "umar-portrait.jpg",  // tall photo next to "About Me" (portrait photo). e.g. "umar-at-work.jpg"
};


// ---------- GALLERY ("Moments along the way" section) ----------
// One line per photo:
//   { photo: "file-name.jpg", group: "Workplace", caption: "A short description." },
// - photo:   the file name inside the photos/ folder
// - group:   where it was taken. Use EXACTLY one of these names (copy-paste):
//              "North End Hospital (ER)"
//              "SDH Sopore (Operation Theatre)"
//              "SDH Sopore (ICU)"
//              "SDH Sopore (General Nursing)"
//              "Maqbool Memorial Hospital"
//              "COVID-19 Sampling"
//              "Training & Events"
//            Once photos have 2 or more different groups, buttons appear to filter by workplace.
//            group is optional: leave it out and the photo shows only under "All".
// - caption: what + where + when, e.g. "Preparing the OT for surgery, SDH Sopore, 2024."
// Photos appear in the same order as this list, so put the best ones first.
// 9 photos show at first; visitors click "Show more photos" for the rest.
// Delete the three example lines once you've added your own (PHOTO_UPLOAD.md does this).
const GALLERY = [
  { photo: "sample-photo.jpg", caption: "Sample photo: this is how a real photo and its description will look." },
  { photo: "", caption: "Example: describe the photo in one short sentence." },
  { photo: "", caption: "Example: where it was taken, or who is in it." },
];
