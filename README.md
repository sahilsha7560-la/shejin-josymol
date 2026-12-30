# Shejin & Josymol — Wedding Invitation

Tuesday, 26 January 2027, 11:30 AM · Infant Jesus Parish Church, Thalore

Static site (plain HTML, CSS and JavaScript, no build step).

## Deploy on Vercel
Upload or import this folder as a project named `shejin-josymol-wedding`. Framework preset: **Other**. No build command.

The link and preview tags use `https://shejin-josymol-wedding.vercel.app/`. If your final address is different, find-and-replace that text in `index.html`. WhatsApp needs the full address to show the preview picture.

## Files
| File | What it is |
|---|---|
| `assets/opening.mp4`, `opening-poster.jpg` | Opening doors video and its first frame (from the original design) |
| `assets/dance.mp4`, `dance-poster.jpg` | **Temporary:** gentle 8-second loop made from the watercolor illustration, and its first frame |
| `assets/gallery/shejin-josymol-01…03.jpg` (+ `-800`) | **Temporary:** the illustration. Only photo 01 is shown for now |
| `assets/og-image.jpg` | WhatsApp / social preview, 1200 × 630 |
| `assets/monogram.svg`, `monogram-gold.svg` | SJ monogram traced from the invitation card |
| `assets/favicon.svg`, `favicon.png`, `apple-touch-icon.png` | Browser and home-screen icons |
| `assets/song.mp3` | Background music (from the original design) |
| `assets/bg-tuscan.jpg`, `couple-footer-bg.jpg` | Section backgrounds |
| `assets/couple-frames.jpg`, `venue-bg.jpg` | Spare backgrounds kept from the original structure (not currently used) |

## Settings (top of `script.js`)
- `betrothalMapUrl`, `ceremonyMapUrl`, `receptionMapUrl` — currently Google Maps searches by venue name. Paste exact share links when you have them.
- `weddingDate` — `2027-01-26T11:30:00+05:30` (India time). "Just Married!" appears from this moment.
- `galleryCount` — how many gallery photos to show (1 to 3).

## Replace the videos (no code changes)
Keep the same file names. Use portrait 9:16 (720 × 1280), H.264 MP4, ideally under 3 MB.

1. **Couple loop:** replace `assets/dance.mp4`. It plays muted on repeat, so make the start and end match. Keep the top 45% fairly clear, because the names sit there.
2. Replace `assets/dance-poster.jpg` with the new video's first frame. It shows while the video loads:
   `ffmpeg -y -i assets/dance.mp4 -frames:v 1 -q:v 3 assets/dance-poster.jpg`
3. **Opening video (optional):** replace `assets/opening.mp4` and `opening-poster.jpg` the same way. End on a calm, light frame, because dark gold names appear over the middle of it.

## Replace the photographs
1. Prepare three landscape photos at **1280 × 855**, with faces near the centre (the layout trims the edges slightly).
2. Save them as `shejin-josymol-01.jpg`, `-02.jpg`, `-03.jpg` in `assets/gallery/`.
3. Save 800 × 534 copies as `shejin-josymol-01-800.jpg`, `-02-800.jpg`, `-03-800.jpg`.
4. In `script.js`, set `galleryCount: 3`.

With only two photos, replace 01 and 02 and set `galleryCount: 2`.

## Still needed from the family
- [ ] 2 to 3 real photographs of Shejin and Josymol
- [ ] A real couple video for the looping section (optional)
- [ ] Exact Google Maps links for St. James Church, Infant Jesus Parish Church and TSC Hall
- [ ] Final website address, if not the one above
