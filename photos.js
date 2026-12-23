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
//            It shows as a small label above the caption. group is optional.
// - sensitive: optional. Add  sensitive: true,  for graphic photos (open surgery, blood, wounds).
//            They show blurred behind a warning until the visitor clicks "View photo",
//            and a "Hide" button blurs them again.
// - caption: what + where + when, e.g. "Preparing the OT for surgery, SDH Sopore, 2024."
// Photos appear in the same order as this list, so put the best ones first.
// All photos sit in one row; visitors use the arrows to slide through them.
// Delete the sample line once you've added your own (PHOTO_UPLOAD.md does this).
const GALLERY = [
  { photo: "neh-farewell-party-2026.jpg", group: "North End Hospital (ER)", caption: "At my farewell party, organised by North End Hospital, May 2026." },
  { photo: "neh-farewell-nursing-staff-2026.jpg", group: "North End Hospital (ER)", caption: "My last day with the nursing staff of North End Hospital, May 2026." },
  { photo: "sopore-ot-femur-surgery-2025.jpg", group: "SDH Sopore (Operation Theatre)", sensitive: true, caption: "Assisting in orthopedic surgery for a fractured femur, January 2025." },
  { photo: "sopore-ot-femur-surgery-2-2025.jpg", group: "SDH Sopore (Operation Theatre)", sensitive: true, caption: "Another view from the fractured femur surgery, January 2025." },
  { photo: "sopore-ot-team-caesarean-2024.jpg", group: "SDH Sopore (Operation Theatre)", caption: "With the OT team after a successful emergency caesarean hysterectomy for severe obstetric haemorrhage, December 2024." },
  { photo: "sopore-ot-orthopedic-surgery-2024.jpg", group: "SDH Sopore (Operation Theatre)", sensitive: true, caption: "Assisting in orthopedic surgery at SDH Sopore, November 2024." },
  { photo: "sopore-ot-second-assistant-2024.jpg", group: "SDH Sopore (Operation Theatre)", caption: "Assisting as second assistant in the OT, October 2024." },
  { photo: "sopore-ot-first-day.jpg", group: "SDH Sopore (Operation Theatre)", caption: "My first day as a theatre nurse at SDH Sopore." },
  { photo: "maqbool-night-shift.jpg", group: "Maqbool Memorial Hospital", caption: "On night shift at Maqbool Memorial Hospital." },
  { photo: "maqbool-first-day.jpg", group: "Maqbool Memorial Hospital", caption: "My first day at Maqbool Memorial Hospital." },
  { photo: "covid-night-frontline-2020.jpg", group: "COVID-19 Sampling", caption: "On the frontline of the COVID-19 pandemic, serving with dedication through the night, July 2020." },
  { photo: "covid-control-room-2020.jpg", group: "COVID-19 Sampling", caption: "Working with my colleagues in the COVID-19 control room, April 2020." },
];
