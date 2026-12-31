# Imported ASCEND materials — September 2026

The intake folder is `ASCEND-Materials/` inside this repository. It is preserved
unchanged and ignored by Git. Back it up independently. The provided
`ASCEND_Logo_v2.jpg` is copied unchanged to `public/assets/ascend-logo.jpg`.

## Trainer fuselage STL and STEP — December 31

The contributor supplied a revised fuselage STL and STEP, replaced in place (same filenames and URLs). The four mounting holes in the electronics floor moved (lengthwise spacing 56.9 mm to 60.0 mm); the overall size and position are unchanged, and the STL is a closed mesh that matches the STEP. The Fusion file was not replaced: the supplied `Fuselage.f3z` is 26.2 MiB, over the Pages limit, because it includes a linked flight controller board model. `Fuselage.f3d` is still the December 30 version until a file without that link is supplied. The previous STL and STEP are kept in `editorial/intake/retired/trainer-fuselage-before-2026-12-31/` (git-ignored).

## Trainer fuselage STL, STEP and Fusion file — December 30

The contributor supplied a new fuselage STL and STEP, replaced in place (same filenames and URLs; the STL keeps the published name `Fuselag.stl`). The STL is a revised shape: a closed mesh whose coordinates match the STEP, which the previous STL did not. It is also exported in a different axis orientation from the previous STL, so check how it sits on the print bed when slicing. The STEP differs from the November 28 file only in its export timestamp. The contributor also supplied `Fuselage.f3d`, which replaces the `Fuselag.f3z` archive; old URLs redirect (301) to it. Its solid contains every vertex of the STEP, and its entries (including Zstandard-compressed ones) contain no names, emails or local paths. The previous files are kept in `editorial/intake/retired/trainer-fuselage-before-2026-12-30/` (git-ignored).

## Trainer parts replaced with the current design set — November 14

The contributor's updated set in `ASCEND-Airplane/` (16 Fusion files and 16 STLs, not tracked) is now the trainer's complete published set. `ASCEND-Materials/RC-Airplanes/Trainer-Airplane/` was made to match it exactly (checked by SHA-256), then `import-materials.py` was run. The previous intake folder is kept in `editorial/intake/retired/trainer-airplane-before-2026-11-14/` (git-ignored).

- **Updated in place** (same URL): Test-Mount (STL and Fusion), and the PETG control horn, foam-tail clip, motor mount, motor mount nut and front wing-band clip.
- **Added:** `64D_TPU_Parts/Fuselag.stl` and `Servo.stl`; `PETG_Parts/Fuselage-Lid.stl`, `empanage-clip-3mm-ply.stl`, `empanage-clip-v-tail-30.stl`, `wind-support-V2.stl` and `Wind-band-clip-rear.stl`; Fusion `Fuselag.f3z`, `Fuselage-Lid.f3d` and `empanage-clip-3mm-ply.f3d`. Per the contributor, the fuselage and servo mount print in 64D TPU and the fuselage lid and 3 mm plywood clip in PETG.
- **Retired:** canopies (standard and stretch), stretched fuselage, the old `Fuselage` STL and Fusion file, servo brackets (T-tail and V-tail), landing gear, the 2 mm plywood clips (plain and with skid, STL and Fusion), the PETG `empanage-clip-v-tail.stl`, `rear-wing-support.stl` and `wing-band-clip-rear.stl`, and `AU-Assembly.f3z` with its resource page (`/resources/trainer-fusion-assembly/`). Their download copies were removed. Old URLs redirect (301) to the closest current part in `public/_redirects`; the landing gear and the assembly page redirect to the parts pages.
- **R2:** `r2-upload/rc-airplanes-trainer-airplane-au-assembly.f3z` was deleted from `ascend-files` on November 14 after the change went live (its URL now returns 404). A byte-identical copy is in the retired intake folder above.
- **Build guide:** Chapter 4's printed-parts grid and materials list now match the new parts (servo mount, fuselage lid, 3 mm plywood clip and sheet). The fuselage, fuselage lid and 3 mm clip images are the contributor's Fusion renders (`ASCEND-Airplane/3D-Part-Pictures/`, cropped to 4:3); the servo mount image is rendered from its STL (`part-*-2026-11.jpg`). The retired parts' images were removed. The chapter's procedure text was not changed.

The library has 105 material records.

## Textbooks are web chapters only — November 8

The contributor keeps revising the textbooks, and the web chapters are now the current versions, so the PDF and Word downloads were removed:

- **FAA Remote Pilot Study Guide** (`airspace-book`): Word original and PDF reading copy. All five chapters are web pages under `/part107/textbook/`.
- **Remote and Autonomous Aircraft Systems** lab manual (`remote-aircraft-textbook`): Word original (R2) and PDF reading copy (R2). Chapters 3 and 4 are web pages. The electronics and PID chapters are planned next; the rest will follow as needed.
- **ASCEND Trainer Airplane Build Instructions** (`trainer-build-instructions`): Word original (R2) and PDF reading copy. The content is the Chapter 4 web page.

The three resource pages remain at their URLs as web-only pages that link to the chapters. The Word originals moved to `editorial/intake/books/` (git-ignored), so `import-materials.py` no longer publishes them. `scripts/import-part107-textbook.py` now reads the study guide from there. `scripts/check-part107-textbook.mjs` checks the source hash only when that file is present (not in CI). `scripts/export-pdfs.py` no longer exports book PDFs. The library has 110 material records. The three R2 objects (`r2-upload/books-remote-aircraft-textbook.docx`, `r2-upload/AltitudeUnknown_Trainer_Build_Instructions.docx`, `r2-upload/remote-aircraft-textbook.pdf`) are deleted after the change is live.

## Trainer STLs updated to the latest designs — November 8

The contributor exported every trainer part from the current Fusion designs (`ASCEND-Airplane/STL/`, not tracked). Only parts whose shape changed, or that were new, were brought in:

- **Replaced** (same filename and URL): `64D_TPU_Parts/Fuselage.stl`, `Nose.stl`, and `empanage-clip-2mm-ply.stl`. The plain plywood clip on the site had been a copy of the clip with a tail skid.
- **Added:** `64D_TPU_Parts/Fuselag-Stretch.stl` and `Canapy for stretch.stl`; `PETG_Parts/Empannage-clip-v-tail-45.stl` and `Empannage-clip-v-tail-45-foam.stl`. Materials follow the matching parts (fuselage and canopy in TPU, V-tail clips in PETG).
- **Removed as outdated:** `64D_TPU_Parts/empanage-clip-2mm-ply-tail-skid.stl`, the older short-skid clip. Its URL redirects (301) to `empanage-clip-2mm-ply-w-skid.stl`.
- **Unchanged:** the other exports had the same geometry as the published STLs.
- **Kept:** `landinggear.stl` and the servo brackets. They are not in the new set but are used by the build guide.
- **Bench test cradle:** `Test-Mount.stl` holds the airplane on a table for motor tests with the propeller on (one printed part). It is in `Trainer-Airplane/Bench_Test/` and has its own resource, `/resources/trainer-bench-test-cradle/`, with the existing `Test-Mount.f3d`.

The textbook's Landing Gear and both 2 mm plywood clip cards now link to the 64D TPU parts. The library now has 116 material records.

## Larger-slot control sticks — December 10

The contributor supplied left and right control sticks with a larger slot for the joystick shaft, because some filament brands print the standard slot too tight. The downloads were named `left-stick` and `right-stick` (`.stl` and `.step`); they were renamed `Left Stick Larger Slot` and `Right Stick Larger Slot` so they can't be mistaken for the standard sticks, which are unchanged. The STLs are in `Tx-3D-Print/` and the STEPs in `Tx-3D-Print/STEP_Parts/`. Measured from the STLs: the outside matches the standard sticks (8 × 8 mm, 28.5 mm and 27.5 mm tall), and the slot is 2.10 × 1.50 mm instead of 2.10 × 1.45 mm and about 13.4 mm (left) and 11.4 mm (right) deep instead of about 3 to 4 mm. The STEP files are AP214 in millimeters with blank author and organization fields. They are listed on `/resources/transmitter-case/`. The library now has 136 material records.

## RC transmitter quick reference card — December 7

The contributor supplied `RC Transmitter Quick Reference Card.pdf` (2 pages, 1.3 MiB), placed in `Tx-Reference/`. The front labels the transmitter's sticks, buttons and ports 1–15 from photos; the back lists the power-up modes and LED signals. The elevator trim positions were checked on an airplane before publishing, and the modes match the V3 transmitter firmware in release 2026.12.7.1. The PDF's only metadata is its title. It is hosted directly and listed on `/resources/transmitter-quick-reference/`, which repeats the card in text. The library now has 132 material records.

## Transmitter case STEP files and new control sticks — December 1

The contributor supplied new left and right control sticks and STEP exports of the transmitter case. `Left Stick1.stl` and `Right Stick.stl` in `Tx-3D-Print/` were replaced in place (same filenames and URLs). The new sticks are 28.5 mm and 27.5 mm tall, up from 18.5 mm and 17.5 mm (the downloads were named `Left Stick.stl`; the original `Left Stick1.stl` name was kept). Three STEP files went into `Tx-3D-Print/STEP_Parts/`: `Trasmitter Case.step` (the case assembly with top, bottom, handle, buttons and both sticks, 9.4 MiB), `Left Stick1.step` and `Right Stick.step`. They are AP214 files in millimeters with blank author and organization fields, all under the Pages limit and hosted directly. They are listed on `/resources/transmitter-case/`. The `v4 Trasmitter Case.f3z` Fusion design still has the earlier sticks. The library now has 131 material records.

## Trainer motor-mount nut wrench — November 28

Added a new trainer part, a wrench for tightening the motor-mount nut, in three forms: `motor-mount-nut-wrench.f3d` (Fusion_Parts), `.step` (STEP_Parts) and `.stl` (PETG_Parts, printed in PETG like the nut). All three are listed on the Fusion, STEP and PETG part pages. The STEP file is a single millimeter solid with blank author fields. The Fusion file's entries (including its Zstandard-compressed ones) contain no names, emails or local paths. The library now has 128 material records.

Later on November 28, the contributor revised the wrench and replaced all three files in place (same filenames and URLs). The new STL is about 135 mm long, up from 125 mm. The checks above were repeated on the new files.

## Trainer STEP part files — November 28

Added 16 STEP exports of the trainer's printed parts under `ASCEND-Materials/RC-Airplanes/Trainer-Airplane/STEP_Parts/`, so teams using CAD programs other than Fusion can edit them. The contributor exported them from the current Fusion designs on November 28. They are AP214 solids in millimeters, with blank author and organization fields. All are under the Pages limit (2.3 MiB total) and hosted directly. `scripts/import-materials.py` now accepts `.step` files. Resource: `/resources/trainer-step-parts/`, listed under CAD & Fabrication > CAD Files and linked from the trainer project page and the Fusion, PETG and TPU part pages. The library now has 125 material records.

## RC Receiver V5 PCB — November 16

Added the ASCEND RC receiver V5 design kit from `ASCEND-Materials/ECAD/Receiver-V5/`: Fusion design (`Receiver.f3z`, 17.8 MiB), schematic (`Rx-Rev-1.sch`), board (`Receiver.brd`) and the v233 manufacturing ZIP. All four files are under the Pages limit and hosted directly. Resource: `/resources/receiver-v5-pcb/`, listed under Electronic Designs > RC Receiver (new) and UAS > Electronics. The contributor's BOM is held back until a build sheet with part numbers is ready, so the page says the BOM is coming soon.

## Flight Controller V4 PCB — November 11

Added the ASCEND flight controller's design kit from `ASCEND-Materials/ECAD/Flight_Controller-V4/`: Fusion design (`.f3z`, 19.2 MiB), schematic, board, BOM, and the v241 manufacturing ZIP. All five files are under the Pages limit and hosted directly. Resource: `/resources/flight-controller-v4-pcb/`. It replaces the "coming soon" note under Electronic Designs > Flight Controller and is also listed under UAS > Electronics and UAS > Flight Controllers. The library has 115 material records.

The spreadsheet has two sheets. Per the contributor, the *Build* sheet is the build guide and the *BOM* sheet is redundant (its 2.2 kΩ and 22 pF lines also carry wrong Digi-Key numbers), so the resource page points builders to the *Build* sheet only. The original file is unchanged.

## RC transmitter case — November 8

Added the transmitter's 3D-printed case from `ASCEND-Materials/Tx-3D-Print/`: 9 STL files hosted on Pages, plus `v4 Trasmitter Case.f3z` (135.5 MiB). The Fusion file was uploaded to `ascend-files` at `r2-upload/tx-3d-print-v4-trasmitter-case.f3z`; its downloaded size and SHA-256 match the original. Resource: `/resources/transmitter-case/`, listed under CAD & Fabrication > Electronics Enclosures and Electronic Designs > RC Transmitter. The case fits transmitter boards V3 and V4.

## Electronic Designs section — November 7

Added the **Electronic Designs** section (`/electronics/`) for ASCEND circuit boards. The first board is RC Transmitter V4 (`/resources/transmitter-v4-pcb/`). `scripts/import-materials.py` now also accepts `.zip` files and checks that they open.

To add another board:

1. Put its five originals in `ASCEND-Materials/ECAD/<Board-Name>/`: the Fusion design (`.f3z`), schematic (`.sch`), board (`.brd`), BOM (`.xlsx`), and the manufacturing/Gerber ZIP.
2. Run `python3 scripts/import-materials.py`. Files over 25 MiB are not copied into `public/`; they need an R2 upload and a `publicUrl` in `materials.json`.
3. Copy `content/resources/transmitter-v4-pcb.md` as the board's resource page (`kind: PCB design`, `topic: electronics`) and list the new asset IDs.
4. In `content/_data/topics.json`, replace that board's "coming soon" topic under `electronics` with `resourceIds`.
5. Run `npm test` and `npm run test:browser`. The library resource counts in `tests/site.spec.js` go up by one for each new resource.

## Trainer Fusion part designs — November 7

Added 19 editable Fusion originals for the trainer (18 `.f3d` and `Nose.f3z`) under `ASCEND-Materials/RC-Airplanes/Trainer-Airplane/Fusion_Parts/`. All are under the Pages limit and hosted directly. They are listed on the new [Trainer Airplane — Fusion Part Designs](/resources/trainer-fusion-parts/) resource and linked from the trainer project page. The existing `AU-Assembly.f3z` archive is unchanged. The library now has 97 material records.

Same day, the contributor renamed five files without changing their contents: `AU-Assembly.f3d` → `Fuselage.f3d` (it is the fuselage, not the assembly), `Canapyv2.f3d` → `Canapy.f3d`, `Canapyv for stretch.f3d` → `Canapy for stretch.f3d`, `unibody-Nose.f3z` → `Nose.f3z`, and `wind-support-V2.f3d` → `wind-support.f3d`. The old download URLs redirect (301) to the new ones in `public/_redirects`.

## Trainer DXF replacement — October 4

The six original trainer tail drawings have been replaced with
`horizontal-feathers.dxf` and `vertical-feathers.dxf`. The resource page and
published downloads now use these two byte-identical copies of the new originals.
The September inventory below describes the original intake.

## Trainer guide replacement — September 26

The revised trainer guide replaces the previous 105-page reading copy with a verified 113-page PDF (22.2 MiB), hosted directly on Pages. The new Word original is 211.7 MiB and is hosted in ascend-files at r2-upload/AltitudeUnknown_Trainer_Build_Instructions.docx. Its full downloaded size and SHA-256 match the updated source. The previous edition is backed up locally under artifacts/trainer-guide-previous.

## September 26 additions

Added eight Part 107 activity/handout documents and six YELLOWSTONE originals, plus ten PDF reading copies. See [intake review](SEPTEMBER-26-INTAKE.md) for file grouping and review notes. All new files are hosted directly on Pages. The library now contains 40 resources and 82 material records.

## Original September 24 import

- 2 books: the FAA Remote Pilot Study Guide and Remote and Autonomous Aircraft Systems lab manual.
- 5 Part 107 PowerPoint decks, linked to their corresponding modules.
- 1 illustrated trainer build guide.
- 33 STL files, 6 DXF files, 2 F3Z assemblies, and 1 F3D design.
- 8 derived PDF reading copies, exported locally using Microsoft Word/PowerPoint.
- 2 aircraft project pages grouping the trainer and fixed-wing research UAS files.

All 50 initial originals have manifest records and resource-page links. At that stage there were
24 resource pages total, including the retained future-resource placeholders.
Existing Airspace resource URLs were preserved: the old example book page now
hosts the actual **complete** Part 107 study guide, clearly labeled as such.

The original `Servo_V-tail.stl` and `Servo-bracket-V-tail.stl` in the trainer's
64D TPU folder have the same SHA-256. Both names are preserved. The similarly
named DXF rudder files have different hashes and remain distinct.

## Reading PDFs

PDFs preserve page layout for browser reading. They do not turn the material
into responsive HTML chapters. Microsoft Word/PowerPoint export the originals
from temporary working copies; the originals are not saved or modified.
PyMuPDF 1.28.2 compresses raster illustrations above 220 DPI to 160 DPI with
JPEG quality 85, while retaining selectable text and vector elements. Some
image types may retain their source resolution.

The verification report is `PDF-VERIFICATION.json`. Every reading copy retained
the exported PDF's page count, extracted text on every page, and link count.
Representative diagram, chart, and photo pages were visually checked. This is
not a complete editorial, regulatory, print-fidelity, or PDF accessibility audit.
The source decks and guide explicitly represent different revision states; no
regulatory claims were silently rewritten during import.

## Local preview versus public deployment

`npm run preview` builds `_preview/`, enables local-only large-file links, and
serves http://localhost:8080. It works with the intake and reading-copy folders
on this machine. Local-only links are labeled on the resource pages.

`npm run build` produces `_site/`. That production output includes only the
small hosted files and configured public URLs. Large files without public URLs
show **Download being prepared**. The source/intake paths never become public
links in the production build. `_preview/` is ignored by Git and must not be
used as Cloudflare's deployment directory.

Cloudflare Pages permits assets up to 25 MiB; large files should use object
storage. The eight large files were uploaded to the `ascend-files` R2 bucket on
September 25, 2026, under `r2-upload/`. Their manifest URLs use the temporary
public development endpoint; a custom downloads domain remains to be configured.
[Cloudflare asset limits](https://developers.cloudflare.com/pages/platform/limits/)

### Large files hosted on R2

Set the actual HTTPS `publicUrl` on each matching record in
`content/_data/materials.json`. Both resource pages and local preview will use
that URL automatically. File IDs and resource-page permalinks stay unchanged.
Do not invent URLs or use expiring signed links for public educational files.

| File | Size | Asset ID |
| --- | ---: | --- |
| National Airspace System-107.pptx | 56.7 MiB | `powerpoints-national-airspace-system-107` |
| Plane v3.f3z | 142.2 MiB | `rc-airplanes-fixed-wing-research-uas-plane-v3` |
| AU-Assembly.f3z | 64.2 MiB | `rc-airplanes-trainer-airplane-au-assembly` |
| airspace.pdf | 29.6 MiB | `airspace-pdf` |
| regulations.pdf | 27.1 MiB | `regulations-pdf` |
| v4 Trasmitter Case.f3z | 135.5 MiB | `tx-3d-print-v4-trasmitter-case` |

## Adding or replacing supplied files

1. Put originals in `ASCEND-Materials/` using the existing folders.
2. Run `python3 scripts/import-materials.py` from the repository root. It
   calculates sizes and SHA-256 values and makes byte-identical distribution
   copies of files small enough for Pages. It preserves configured public URLs.
3. Add the generated asset IDs to the appropriate resource's `assetIds` list.
   Create a new Markdown resource page if needed. The site does not guess how
   new source files belong in the curriculum.
4. To regenerate the existing eight PDF reading copies on macOS, use
   `python3 scripts/export-pdfs.py` with Word/PowerPoint installed. The script
   exports copies from temporary working files.
5. Run `scripts/prepare-reading-copies.py` in a Python environment containing
   `pymupdf==1.28.2`, then `python3 scripts/register-reading-copies.py`.
   Conversion tools are optional authoring dependencies; production builds and
   GitHub checks need only the checked-in static files and Node dependencies.
6. Run `npm test`, `npm run test:browser`, and review `npm run preview`.

The initial eight PDF source mappings are listed in `scripts/export-pdfs.py`. Extend
that list and the reading-copy registration map for additional documents.
Metadata defaults do not assert an author, version, or reuse license unless
supported by the supplied document. The manifest centralizes file delivery;
resource Markdown remains the place for learner-facing titles and descriptions.

Additional reading-copy mappings are in scripts/additional-reading-copies.json. Both export-pdfs.py and prepare-reading-copies.py accept optional PDF stems to process selected documents.
