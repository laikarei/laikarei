# CHECKPOINT / 2026-12-15

## Recorded state
- Remote: https://github.com/laikarei/laikarei.git
- Local path reported: `~/Desktop/F/web/2027/laikarei`.
- Artist terminal confirmed clean main synchronized with origin/main, then created local `gestural-01`. VS Code screenshot confirms that branch. Current local state must be rechecked.
- Remote main inspected: index.html, bio.html, funa.html, contact.html, css/styles.css, assets/, CNAME. Static site, no build system or own JS identified; external YouTube playlist. CNAME points to laikarei.com. Actual publishing settings not verified. Preserve all originals.
- `prototype/index.html` is the canonical Gestural Study 01. Its documentation and audio placeholders are intentional. Original Kraken and Tráctaro images and audio excerpts are pending.
- PROTOTYPE_001 confirmed the `gestural-01` branch, local HTTP preview and prototype index in Brave. No remote writes or deployments were performed.

## WEB_002 · Return to Gesture 01

- Applied lime-white `#F0EFE9`, text `#20201C` and fine static monochrome grain at 5% opacity across the prototype. The grain is drawn in CSS behind the content.
- Retained the original composition, typography, scale, navigation and interaction. The intervention was limited to the prototype stylesheet and project documentation.
- Verified the index and FUNA in Brave at `http://localhost:8000/prototype/` and returned to the index with Escape. Mobile and reduced-motion review remain pending.

## WEB_003 · Information Architecture

- Restored FUNA’s original night palette and plain background. The CSS changes are limited to that restoration.
- Structured FUNA around Recorded work, Udine session and the link to Postballad. The index and FUNA both open the same standalone research view. Kraken and Tráctaro separate the work, process, institutional documentation and credits. About / Contact links the biography and chronology to the works and includes the public contact links.
- Pending FUNA materials include the track selection, selection and export of the Udine studio render, and integration of the Udine photos and programme mentioned in the curatorial record. Original Kraken and Tráctaro materials and full credits await verification.
- Checked the FUNA surface, both routes to Postballad, About / Contact, its links to Kraken and Tráctaro, browser Back and Escape in Brave on the local server.

## WEB_003 · Implementation

- `git apply --check` rejected `WEB_003_content.patch` at the original prototype markup. Merged the editorial changes manually into the current HTML and retained the linked chronology. The curated copy lists the release date, the Udine performance and the confirmed roles for Kraken and Tráctaro. Pending assets and credits are tracked in `CURATORIAL.md`.
- Confirmed FUNA still uses its original night palette and plain background. The intended lime-white surface is the index. The current CSS also gives that surface to Kraken, Tráctaro, Postballad and About / Contact. The discrepancy remains open. The CSS and JavaScript blocks match their pre-edit bytes.
- Verified all six local routes, 14 navigation controls and four chronology links against the actual markup and script with a simulated DOM, including history events and Escape. The post-edit Brave run was interrupted before the visual pass was complete.

## CHECKPOINT_WEB_003

- Reviewed Index, FUNA, Kraken, Tráctaro, Postballad and About / Contact in Brave at desktop size and at an emulated 320 CSS px. At 320 px, the six views fit horizontally. FUNA stacks the date above each entry, and Kraken and Tráctaro stack their content. Kraken switches from two columns at 651 px to a single column at 650 px.
- Verified the index, both routes to Postballad, the return link to FUNA, the chronology links, browser Back and Forward, and Escape.
- With Brave DevTools emulating `prefers-reduced-motion: reduce`, the reduced-motion rule applied during navigation and disabled CSS animation and transitions. The stylesheet still shifts controls on hover and press without interpolation.
- FUNA displays its dark surface. Kraken, Tráctaro, Postballad and About / Contact display the lime-white index surface. Kraken and Tráctaro show empty bordered areas for pending materials. Brave requests `favicon.ico` and receives HTTP 404. These findings are recorded for later review.

## WEB_004 · Gesture 01.1 / Index consolidation

- Started from `fb9ad06` on `gestural-01`. The index lists FUNA (2026), Kraken (2025), Tráctaro (2025) and Nadan (2024). Removing the fourth-row CSS override gives Nadan the shared project typography and spacing.
- Protophony is the provisional name for the ongoing research now contained in FUNA. The previous standalone route was retired. Nadan uses the existing work layout with its confirmed title and year. FUNA retains its original night palette.
- Verified the four project routes and About / Contact in Brave. Browser Back, Forward and Escape worked for Nadan. At 320 CSS px, inspected the index, Nadan and FUNA, including the stacked entries and Protophony. The navigation script matches the baseline.

## SESSION_CLOSE_20261216

The web development session closed on 2026-12-16. The current local version on `gestural-01` and its Git history are preserved. **Gesture 01.3 / Works & Archive** is the new external editorial reference. Integration into the repository is pending.

- Integrate Gesture 01.3 / Works & Archive.
- Assemble sound and visual documentation.
- Verify credits.
- Expand the historical archive.

## WEB_005 · Gesture 01.3 / Works & Archive

- Integrated the artist-supplied reference into `prototype/index.html` on `gestural-01`. Kraken (2018–2025), Tráctaro (2022–2025) and Nadan (2023–2024) now have dated chronologies and documentation links. The work views and biography trace the projects’ development across Chile, Italy and Germany. About / Contact adds DLA, MUTEK 2011, press coverage and Madreloba, and retains the public email and work links.
- FUNA keeps its night surface and presents the ongoing study under Research within the work view. The album link remains in place. Hypervoid remains a candidate for track selection. The index order, years, type scale and navigation script are retained. The index width is capped by the available space to correct pre-existing overflow at 651 and 768 CSS px. The original site and both work material placeholders are intact.
- Local WebKit checks passed at 320, 375, 650, 651, 670, 768, 1024 and 1440 CSS px. Tested all six views, direct fragments, the About work links, Back, Forward, Escape, the one- and two-column layouts, and horizontal fit. Checked the focus and reduced-motion rules in the stylesheet. The operating system’s reduced-motion preference was inactive during the run, and the browser pass did not exercise a physical keyboard. Brave headless did not complete.
- The archive and project links were taken from the supplied reference. External destinations and full credits await a separate review, along with the sound and visual documentation already listed as pending.

## WEB_008 · Gesture 01.9 / Documentary & Sound Integration

- Started from clean `gestural-01` at `8fad92f`. Integrated the compact FUNA I Bandcamp album player and direct release and track links into Recorded work. The player and both alternatives returned HTTP 200. The browser layout test used a local copy with the remote frame blocked. Audio playback was not exercised.
- Integrated the Udine archive from `gesture_01.9_fullsize.html`: Performance (4), Session (5) and Programme (3), with the H-4/HIDE Collective Production Session context. Extracted 12 WebP files to `assets/funa/udine/` without re-encoding. Checked the source dimensions, proportions and duplicate hashes against the existing assets.
- The documentary field uses the reference’s desktop and mobile proportions. It retains its size when paging and when the expanded viewer closes. The modal opens fitted, can switch to scrollable 1:1, and returns focus to the document on Escape. Site navigation retains its previous Escape behavior outside the modal. The other work views and original styles were checked against HEAD.
- Passed 1,035 local WebKit checks at 320, 390, 650, 651, 768 and 1440 CSS px, including all 12 documents, pagination, both viewer modes, browser history, arrow keys and Escape using DOM events, focus restoration and horizontal fit. A test copy forced the existing reduced-motion rule and verified the resulting computed styles. No Computer Use was used.
- Before publication, confirm photographic credits and obtain authorization for the front and reverse of the private session invitation. The proposed Udine studio/session render still awaits selection and export.

## WEB_009 · Gesture 01.12 / Documentary Composition

- Started from clean `gestural-01` at `7856afb`. Integrated only the Kraken material from `gesture_01.12_editorial.html`. The chronology links to separate NAVE and Espacios Resonantes views, with the supplied lead images, editorial grid, mobile sequence and technical preparation group. The festival programme and dossier confirm the 26 November 2022 performance at Quinta Bella. The archive has no sound recording.
- Extracted eight NAVE and twelve Espacios Resonantes WebPs into `assets/kraken/nave/` and `assets/kraken/espacios-resonantes/`. Checked the bytes, source dimensions and asset uniqueness. Index, FUNA, About, Tráctaro and Nadan markup match HEAD, as does FUNA’s archive script.
- Passed 1,909 local WebKit checks at 320, 390, 650, 651, 670, 768, 1024 and 1440 CSS px. Checked direct routes, chronology links, cross-links, browser Back and Forward, both editorial layouts, all 20 photographs, fitted and scrollable 1:1 viewing, Escape via DOM keyboard events and focus restoration. The checks ran without Computer Use.
- Pending before publication. Confirm image-specific credits and publication permissions for both archives. The festival’s general photography credit is recorded in `CURATORIAL.md`.

## WEB_006 · Gesture 02.9 / Editorial baseline

- On 17 December 2026, integrated `gesture_02.9_kraken_complete.html` into `prototype/index.html` from clean `gestural-01` at `845a1c3`. Gesture 02.9 is the approved baseline for the editorial close on **31 December 2026**. The approved CSS and script are carried over verbatim. HTML changes relative to the reference are limited to the embedded image URLs.
- Kept the vertical register, date placement and single contextual photograph. Integrated Kraken’s dossier introduction, sound design diagram, NAVE, Espacios Resonantes, CEINA and Mirabilia, plus the credits and dossier images. The direct Kraken residency link is in the prototype. The earlier NAVE archive link and public email are retained in `CURATORIAL.md`.
- Verified 51 image references against their source bytes by SHA-256. Reused 32 unique existing assets and extracted 17 new originals with no recoding: eight CEINA WebPs, seven Mirabilia WebPs and two dossier PNGs.
- Passed 693 functional WebKit checks at 320, 390, 650, 700, 701, 768, 1024 and 1440 CSS px. Checked direct routes and disclosure fragments, Back and Forward, keyboard focus, local image dimensions, responsive fit and the viewer at Fit to screen and 1:1. The offscreen functional test scheduled animation-frame callbacks explicitly. The Bandcamp frame and external candidate covers were blocked in the test fixtures. Streaming and live external-image loading were outside the browser pass.
- In the snapshot comparison, Index at 1440 px and FUNA, Kraken and the CEINA disclosure at 320 and 1440 px matched pixel for pixel. At 320 px WebKit rendered the integrated index photograph 4 px higher and the footer 8 px higher. A follow-up also found a small index difference at 375 px. The approved CSS was retained.
- Attribution, publication permissions and provisional references remain open for editorial review.

## WEB_007 · Gesture 02.23 / Openings

- On 18 December 2026, integrated `gesture_02.23_openings.html` from clean `gestural-01` at `4d05778`. Gesture 02.23 is the approved baseline for the editorial close on 31 December 2026. The supplied HTML, curatorial copy, CSS and JavaScript are unchanged apart from the embedded image URLs. The four work openings and eight independent photographic records are present.
- Verified 70 embedded image references by SHA-256. Reused 49 unique existing assets and extracted 18 originals without recoding: one About portrait, one Udine photograph and 16 Tráctaro images across Project initiation, CEINA and NAVE. The NaDan index cover retains the reference’s external URL.
- Passed 1,438 local WebKit checks at 320, 375, 390, 520, 521, 650, 700, 701, 768, 850, 851, 1024 and 1440 CSS px. Checked routes and fragments, record navigation and parent context, Back and Forward, responsive fit and column changes, local image dimensions, and fitted and 1:1 viewing with focus restoration. The offscreen fixture scheduled animation-frame callbacks explicitly and blocked the Bandcamp frame and the external NaDan cover. Live external loading was outside the pass.
- Attribution and publication permissions remain open. The integration is local and awaits review before committing, pushing or deploying.

### WEB_007 final review

- Confirmed Gesture 02.23 as the approved site baseline. All 70 embedded photographic references match the source by SHA-256. The 18 untracked assets are referenced by the approved integration and add no duplicates to the 49 reused assets.
- Passed all 70 route and viewport combinations in WebKit, covering the 14 site routes at 320, 375, 700, 850 and 1440 CSS px. The run also checked browser history and both viewer modes. External media were blocked in the offscreen fixture.
- The audited diff contains only the prototype, these three project records and the 18 assets. This review changed only the project records. The Git index is empty and the commit awaits approval.

## WEB_008 · Gesture 02.24 / Temporal refinement

- Updated the index and work openings to FUNA (2026–), Kraken (2018–2025), Tráctaro (2022–2025) and NaDaN (2023–). Public labels, including the accessible index label, use NaDaN. Internal fragments and chronology entries retain their original values. Closed spans describe the documented period.
- Verified that the HTML changes from `52b45a2` are limited to the requested dates and spelling. Styles, scripts, photographs and image references match Gesture 02.23.
- Passed 1,659 local WebKit checks across 13 widths from 320 to 1440 CSS px, including single-line date labels, opening spans, routes, history and the photograph viewer. External media were blocked in the offscreen fixture. The changes await review on `gestural-01`.

### Kraken programme documents

- Updated the CEINA chronology, record navigation and viewer captions to 2023–2024. The record lists three presentations, with individual dates pending confirmation. The existing photos, styles and viewer are intact. A further 1,711 local WebKit checks passed between 320 and 1440 CSS px.
- Copied the supplied 1080 × 1080 WebPs for *Junio Inmersivo* and the 2022 Espacios Resonantes festival poster. Both match their Downloads originals by SHA-256. Each appears under Programme, after the photographic sequence and before the return link. The existing viewer is shared with the photographs. Attribution and publication permissions await review.
- Passed 1,921 local WebKit checks at 13 widths from 320 to 1440 CSS px, including both Programme fragments, fits to screen, native 1:1 dimensions and focus restoration. The existing photograph markup, styles and scripts match the state before the posters were added.

## WEB_008_009 · Kraken and NaDaN

- Verified all nine original WebPs from `WEB_008_009_Kraken_NaDaN.zip` against `SHA256SUMS.txt`. Integrated eight files byte for byte. `IMG_4319.webp` remains in the source ZIP outside the public selection.
- Added the alternate poster beside *Junio Inmersivo* in Kraken’s CEINA Programme. Both advertise the same dates. The 2023–2024 period and three performances remain as recorded, with individual dates pending confirmation. The existing poster at Espacios Resonantes remains in place.
- NaDaN uses the vertical `Root+J_6_print.webp` for the index preview and project opening, with no cropping. The Guanaqueros chronology entry opens an independent record with four Process photographs and three Encounter photographs in the supplied editorial order. The project narrative and *Into the Wild* link are intact.
- Passed 2,269 local WebKit checks at 13 widths from 320 to 1440 CSS px, including the Guanaqueros navigation, uncropped opening proportions, both CEINA posters and the shared viewer’s fit, 1:1 and focus behavior. The offscreen fixture blocked external media.
- Attribution and publication permissions await editorial review. The changes are local on `gestural-01` and await visual review.

### Guanaqueros / Nine photographs

- Added `root_1.webp` (2000 × 2630) at the start of Process and the approved original `CEA41A72-E339-40D8-ACF4-3F274DE0486E.jpg` (828 × 1472) at the end of Encounter. Both match the Downloads originals byte for byte. The cover, narrative, existing sequence and shared viewer were retained.
- Passed 2,401 WebKit checks at 13 widths from 320 to 1440 CSS px, including image order, responsive image bounds, original proportions, fitted and 1:1 viewer dimensions and focus restoration. The changes remain local pending review.

### NaDaN / Horizontal opening

- Replaced the index preview and opening photograph with `IMG_4325.webp` (2048 × 1152), verified byte for byte against the Downloads original. The opening uses the same full-width hero rules as Kraken and Tráctaro, with the original 16:9 proportions. The vertical `Root+J_6_print.webp` remains in Encounter. Site copy, navigation and the viewer script are unchanged.
- Passed 2,480 local WebKit checks at 13 widths from 320 to 1440 CSS px, including the index preview, full-width opening, 1:1 viewer and focus restoration. The changes remain local pending visual review.

### Index photographic frame and NaDaN narrative

- The four index photographs share a 16:9 frame, use cover fitting and have individual focal positions. Checked eight WebKit captures at 320 and 1440 CSS px. The frame bounds matched across all four projects at each width. The originals, work openings, records and navigation script are intact.
- Replaced the NaDaN narrative with the approved 19 December 2026 text in seven paragraphs and retained all three italic spans. The project composition, credits and other public copy are unchanged.
- Passed 707 WebKit checks across 18 viewport sizes, including stationary framing and surrounding layout, hover and focus switching, mobile links and browser history, and the approved paragraph and emphasis structure. The changes remain local pending review.

### Visible photograph captions

- Removed the 84 visible captions and their reserved spacing from the index, openings, records and About. The expanded viewer keeps its title and controls and copies the original image alt text. The Tráctaro reconstruction source note remains visible alongside the record date.
- Passed 2,844 local WebKit checks at 13 widths from 320 to 1440 CSS px. Checked the fixed 16:9 index frame, image proportions, record navigation, and the expanded viewer with no caption row. The original site pages had no photograph captions to remove.

### Gallery refinement

- Reviewed all nine photographic sequences individually and adjusted only their rows, scales, alignments and spacing in `prototype/index.html`. Inspected full-sequence WebKit captures for all nine. Verified that the 73 record photographs retain their order and original aspect ratios and still use the same viewer. The surrounding views, links, headings, scripts and asset bytes match the pre-edit state.
- Passed 4,862 WebKit checks across 13 widths from 320 to 1440 CSS px, including mobile stacking, column bounds, preserved proportions, fitted and 1:1 viewing, and focus restoration. The tests loaded the existing prototype directly. No additional HTML prototype or integration file was created.
- The changes remain local on `gestural-01` pending approval.

### Gallery recomposition

- The previous gallery refinement was not approved in visual review. Rebuilt the nine sequences as diptychs and triptychs on a shared grid. Each photo keeps its source aspect ratio, with equal heights within rows and a single horizontal and vertical gutter. Removed both offset layouts. Udine Live now uses two landscape diptychs and Tráctaro CEINA uses three, followed by its full-width closing photograph.
- Reviewed all nine sequences in WebKit at 320 and 1440 CSS px. Passed 6,667 checks across 15 widths, covering row heights, gutters, responsive grouping, the 73 photographs and the shared viewer. Compared the photos, sequence, text, navigation, viewer script and asset hashes against the existing prototype.
- Visual review approved the recomposition of all nine photographic galleries in `gestural-01`.

### Responsive review and consolidation

- Restored focus to the corresponding documentation link on return from a record, preserving the anchor scroll position. Adjusted the desktop title of Espacios Resonantes to fit its sidebar without changing the gallery.
- Passed 188 WebKit checks at 320, 390, 768 and 1440 CSS px, including both return links in each of the nine records and the Espacios Resonantes title bounds.

## WEB_004 · Mobile Main

- Mobile Main approved. The design is frozen for the WEB_005 / WEB_006 editorial and documentary audit.
- At 700 CSS px and below, the index places the full contextual image above the project list. Both share the same side edges within a centred module. The original photograph proportions and existing navigation behavior are preserved.
- Passed 98 WebKit checks at 320, 390, 444 and 768 CSS px. Captured the 390 px index for review. The 768 px index capture matched the prior baseline byte for byte. The prototype change is confined to the existing mobile index stylesheet.

## WEB_008 · Audiovisual integration

- Added two documentary videos using a shared on-demand YouTube player. Kraken appears in its CEINA record. Tráctaro appears in the GAM chronology entry at `#tractaro-gam`. Both videos have direct YouTube links, and all prior audiovisual records remain in place.
- The player uses `youtube-nocookie.com`, opens at 16:9 without autoplay and unloads when closed or when leaving its view. It fits the existing content column.
- Passed 104 WebKit checks across Kraken CEINA and Tráctaro GAM at 320, 390, 768 and 1440 CSS px, including placement, activation, player proportions, touch target size, focus and history. The earlier live test loaded both videos' metadata and remained buffering at 0:00. End-to-end playback remains unverified.

## Batch R01–R06 · Editorial refinement

- The index footer uses the supplied FUNA Instagram, Bandcamp and SoundCloud URLs. The same three links appear at the end of FUNA. The release player and About / Contact retain their original destinations.
- Updated the FUNA description, release copy and chronology labels. The release block retains H-4 and the existing Bandcamp player. The chronology links directly to the HIDE Bandcamp release through HIDE031 · H-4 and retains access to Udine documentation and the vocal research disclosure.
- Checked the footer and FUNA in WebKit at 320, 390, 768 and 1440 CSS px.

## Batch R07–R13 · Kraken editorial refinement

- Updated the project metadata, Sound design text and two-layer diagram, and the Project initiation and CEINA chronology descriptions. Removed the two shortcuts under the introduction and the 2025 dossier visual reference from the interface. The original dossier images remain in `assets/kraken/dossier/`.
- Checked the affected Kraken elements, diagram bounds and the CEINA record link in WebKit at 320 and 1440 CSS px.
- The Kraken chronology displays years only. The existing year range for CEINA and the more specific dates in the documentary records are retained.
- In the Kraken chronology, the CEINA video link uses the label “CEINA / Video” and opens the supplied recording at 0:00.

## Batch R14–R18 · Tráctaro and chronologies

- Updated the two Sound composition paragraphs, spaced the source note from the body text and removed the two shortcuts under the Tráctaro introduction. The sound and documentation sections retain their anchors.
- Removed the visible chronology headings in FUNA, Kraken, Tráctaro and NaDaN. The columns remain named for accessibility and start with the first entry. Date labels show years or year ranges and retain ONGOING for active research. Dates inside the documentary records were preserved.
- Checked the affected layout and content in WebKit at 320 and 1440 CSS px.

## R19 · Global separator refinement

- Shared CSS removes the rule above the first chronology entry and redundant rules inside narrative blocks and around documentary links in FUNA, Kraken, Tráctaro and NaDaN. The dividers between entries and at the opening and footer boundaries retain their original styling.
- Reviewed the four project openings in WebKit at 390 and 1440 CSS px.

## R20 · Global editorial rhythm

- One shared CSS rule places a 48 px left-aligned divider before FUNA · HIDE031, Kraken Sound design, Tráctaro Sound composition and the passage on sound and poetry in NaDaN.
- Increased spacing before players, the Kraken diagram and technical or documentary references. Full-width dividers continue to mark structural boundaries and chronology entries.
- Reviewed all four passages in WebKit at 320 and 1440 CSS px.

## R01–R20 · Approved consolidation

- The editorial refinements to the index and four projects are approved for consolidation on `gestural-01`. This includes the final link destinations, revised copy and technical diagram, chronology labels, and shared divider and spacing rules.
- The consolidation preserves the approved layout and uses the targeted WebKit checks recorded above. It adds no design changes.

## R22 · NaDaN / Audiovisual studies

- Added the 2023–2024 Audiovisual studies entry between Guanaqueros and Into the Wild. Sound and moving-image excerpts are pending. The published entry contains only its date, title and description.
- Verified the chronology order and the existing grid and separators in WebKit at 320 and 1440 CSS px.

## R23 · NaDaN / Media integration

- Added the selected 60-second study to Audiovisual studies using native controls, a poster from 0:25 and `preload="none"`. The 720 × 1280 H.264 MP4 retains the uncropped 9:16 frame and the original AAC audio bit for bit. Faststart is enabled. The MP4 is 18,673,735 bytes and the source master remains outside Git.
- Moved the player to the independent `#nadan-audiovisual-studies` record. The chronology entry opens it via View documentation. Both return links restore focus to that link, and playback pauses when the record is left.
- Verified full decoding with FFmpeg. Checked the direct route, chronology link, history, return focus, playback and player bounds at 320 and 1440 CSS px in Brave, using a local server with byte-range support.

## R24 · NaDaN / Audiovisual studies

- Reused the Espacios Resonantes record template for the NaDaN sidebar and updated the composition text to describe the Guanaqueros recordings, the vibrations of the wood and the use of voice and electronic processing. The record navigation opens Guanaqueros and uses the existing exhibition documentation link for Into the Wild. The 9:16 player retains its original layout and source.
- Checked the sidebar, navigation and playback in Brave at 320, 768, 851 and 1440 CSS px.
- Renamed the entry and record to Audiovisual composition and applied the supplied description to both. The longer heading uses the desktop type scale of Espacios Resonantes. Verified the heading, navigation and playback at 320, 768, 851 and 1440 CSS px.

## R25 · External audiovisual hosting

- Cloudflare R2 is active. The Standard bucket `laikarei-media` serves the NaDaN study export through `media.laikarei.com`. Keep audiovisual masters and MP4 derivatives outside Git. The existing YouTube records retain their hosting.
- Object key `nadan/NaDaN-R25-web.mp4`, uploaded directly from the verified Downloads copy with `Content-Type: video/mp4`. Size 258,623,455 bytes. SHA-256 `ed1e06a185952d40ca66ce47e26275dde0c8897f132de7b2a3633ad49c2a2daa`. The MP4 has Faststart, H.264 at 1080 × 1920 and the unmodified AAC audio track.
- The HTML5 source and fallback link use the same HTTPS object. The existing poster, controls, 9:16 layout and `preload="none"` remain in place. Brave playback from the production URL passed in the local prototype at 320 CSS px (mobile emulation) and 1440 CSS px (desktop), including seeking to 2:00 and browser-observed HTTP 206 responses.
- HTTPS certificate validation passed. HEAD returned HTTP 200, `Content-Type: video/mp4`, `Content-Length: 258623455` and `Accept-Ranges: bytes`. A GET with `Range: bytes=0-65535` returned HTTP 206 and `Content-Range: bytes 0-65535/258623455`. The returned bytes matched the local export.
- The apex now uses Cloudflare nameservers. The live homepage, Bio, FUNA, Contact and the public stylesheet all returned HTTP 200 over HTTPS. This verification touched only the checkpoint.

## NaDaN · Two audiovisual studies

- Restored the original 60-second study alongside the 177.767-second R25 export. The two independent 9:16 HTML5 players sit side by side above 850 CSS px and stack at 850 CSS px and below. Each retains native controls, inline playback, `preload="none"` and voluntary playback. Both pause on leaving the record.
- The first study uses its own poster from 0:25. The R25 player uses a new poster from 0:15 of that video. R25 streams from R2. The original study plays from the Git-ignored local MP4, pending upload to R2 for production.
- Verified playback, seeking, both posters and the layout in Brave at 320, 768, 1024 and 1440 CSS px. Both media sources returned HTTP 206 in the test.
- Increased the desktop player width to a 340 px maximum while retaining the existing gutter, 9:16 ratio and mobile stack. Starting either player pauses the other without resetting its position. Verified playback and resumption in both directions in Brave at 320, 850, 851 and 1440 CSS px.
- Approved for local consolidation on `gestural-01`. The commit scope is the NaDaN record, R2 integration, both JPEG posters and the media ignore rules. Both MP4 files remain outside Git. The original 60-second study still needs its own R2 object before publication.

## A01–A11 · About / Contact

- Applied the supplied biography and Archive introduction, kept the practice subtitle, and removed the redundant location labels and Archive eyebrow. Contact now starts with the existing public email and retains Instagram, Bandcamp and SoundCloud.
- DLA shows 2007. Selected press lists 2011 and 2014 as separate documented years. The historical entries, reference URLs and portrait remain in place.
- Verified the section in Brave at 320, 700, 701 and 1440 CSS px, including the layout at the 700 px breakpoint and the contact order.
- A11 identifies the artist behind Laika Rei in the biographical lead only. The site title, archival names, institutional references and credits retain their original wording. Verified the new lead at 320, 700, 701 and 1440 CSS px in Brave.
- Refined the About opening to place the identity and practice dates under the title, with the supplied disciplinary statement and three biographical paragraphs in the adjoining column. Archive, Contact and the portrait remain in place. Verified the responsive hierarchy and balanced statement wrapping in Brave at seven widths from 320 to 1440 CSS px.

## NaDaN · Into the Wild

- Added the independent `#nadan-into-the-wild` record with the supplied exhibition description, existing exhibition reference, shared sidebar navigation and return links. The NaDaN chronology and Audiovisual composition sidebar open the record. The project and all three records use the approved Visual Art and Sound Art credits.
- The Downloads originals were HEIC. Exported WebP derivatives at their original 2268 × 4032 resolution, with no cropping. Verified the visual sequence as IMG_8510 (monitor), IMG_8518 (wood, stone and threads), IMG_8516 (sculptural detail) and IMG_8517 (graphic work). The shared viewer serves the full-size WebPs.
- Verified direct entry, navigation and return focus, photo viewer and the one- to two-column gallery at 320, 768, 850, 851 and 1440 CSS px in Brave.
- Before publication, upload the first Audiovisual composition video to Cloudflare R2 and verify all production media URLs. The definitive ten-minute video installation is reserved for a later iteration.

## Prepublication candidate · gestural-01

- Included the four Into the Wild WebPs and the monochrome favicon in the candidate. Updated the public browser title, biography-derived description and Open Graph card. The card uses the existing authorized portrait at `/assets/bio_laika.png`. Recorded the artist’s publication authorization in CURATORIAL.md and added Tommaso Gallina’s credit at the end of the Udine concert gallery.
- Rehearsed the site from `http://127.0.0.1:8875/` using a local copy with `prototype/index.html` at the root. All 97 candidate files returned HTTP 200. The historical Bio, FUNA and Contact pages and their stylesheet match the existing site. Verified the document routes, heading and return focus, Enter and Escape in the photo viewer, and both MP4s using the production R25 source and the local backup for the first study. The rehearsal contains no MP4 files.
- Manual prepublication actions: upload `assets/nadan/audiovisual-studies/audiovisual-study-01.mp4` (18,673,735 bytes) to R2 bucket `laikarei-media` with key `nadan/audiovisual-study-01.mp4` and `Content-Type: video/mp4`. Confirm Bandcamp playback and the two Instagram destinations in a regular browser. The Bandcamp release links responded in automated checks; both YouTube embeds reproduced in the root rehearsal.
- After approval, confirm the GitHub Pages publishing source and preserve the working baseline `7b97348`. Publish the root entry and required assets in one reversible change, retaining the existing `CNAME`, DNS, R2 configuration and historical HTML paths. If the public smoke test fails, revert that release commit on the publishing branch and verify the restored site over HTTPS.

## Release candidate v1.0 · gestural-01

- The approved prototype is now the root `index.html`. The `/prototype/` entry forwards query parameters and fragments to the root. Historical Bio, FUNA and Contact, their stylesheet and `CNAME` match the currently published files. The FUNA release module includes the cover from the matching local PNG, exported as a 768 × 768 lossless WebP (622,546 bytes). The Udine hero, release copy and Bandcamp embed remain in place.
- The first NaDaN study is served directly from the single versioned MP4 exception in `.gitignore` (18,673,735 bytes). This supersedes its earlier R2 upload requirement. R25 remains on `media.laikarei.com`. No master was added to Git.
- The definitive local preview is `http://127.0.0.1:8001/`. Checked 99 HTTP routes and assets, 90 internal fragments and 17 views at 320, 768 and 1440 CSS px. Both MP4s played and sought by byte range at 320 and 1440 CSS px. Checked the FUNA module at six widths and verified keyboard opening, Escape, return focus and the compatibility redirect.
- GitHub Pages run 29651787089 built and deployed `main` at `7b97348` successfully. The commit has its site entry at the repository root and no `docs` source. The live homepage, historical pages and stylesheet match that commit byte for byte. Preserve it as the local rollback tag `rollback-pre-v1.0`. The current Pages settings screen remains to be confirmed with account access before publishing.
- Prepublication gates: get final approval, confirm the active Pages source settings and confirm Bandcamp playback in a regular browser. If the eventual release fails its public smoke test, revert the release change on the publishing branch and check the restored HTTPS routes against the rollback reference.
- Second iteration: the definitive Into the Wild video installation, outstanding photographer attributions and responsive image derivatives. Keep the approved publication authorization and existing credits in CURATORIAL.md.

## v1.0 · Published baseline

- GitHub Pages published `0ea297468e33fc3675bf52e6a99a7150df99f834` from `main` / root by fast-forward, with HTTPS enforced and `laikarei.com` as its custom domain. Deployment run 50708574683 succeeded. Verified the public homepage, historical pages, prototype redirect and stylesheet against the published commit. The 86 referenced graphics matched their Git bytes. Both MP4 URLs returned HTTP 206 with the expected content type and bytes.
- The final approval of this baseline included the DNS check, Pages source and manual Bandcamp playback. The local rollback tag `rollback-pre-v1.0` remains at `7b97348`. Neither the domain settings nor the R2 configuration changed.

## v1.0 · Final local review

- Set the four project subtitles directly below their titles at the existing secondary scale, reusing approved disciplinary terms and retaining the existing place and credit references. Guanaqueros now shares the NaDaN record navigation, with distinct links to Process and Encounter. Its gallery and viewer markup remain unchanged.
- Added Press photos between Archive and Contact. The available original was `IMG_0863.JPG` at 4000 × 3000, copied byte for byte. The original is available as an individual download and the biographical portrait remains in place.
- Verified the three refinements, focus and the original-byte download from the local root at six widths between 320 and 1440 CSS px. The two audiovisual players, first versioned MP4, Cloudflare R2 source and `CNAME` remain in place. The local revision awaits approval.

## v1.0 · Final editorial pass

- Reviewed the visible text of all 17 existing views. Applied only local edits that preserve meaning, dates and attributions. Retained the existing FUNA and NaDaN project narratives. The NaDaN record now displays Audiovisual studies across its entry, title and navigation, with the original fragment and both video sources.
- Contact links to the new Press photos record and to the FUNA Bandcamp release. Press photos retains the original download and returns focus to its Contact link. Its addition brings the local candidate to 18 views.
- Verified the press download and return focus at six widths between 320 and 1440 CSS px, and checked all fragments and unchanged media sources.
- The artist approved the final editorial pass with the supplied Kraken and Tráctaro sentences. Rechecked both passages in the root candidate. GitHub Pages was confirmed as `main` / root with HTTPS and `laikarei.com` as its custom domain. The approved release is designated `v1.0`, with `rollback-pre-v1.0` retained at `7b97348`.

## v1.0.1 · FUNA album access

- The v1.0 iframe used the H-4 edition (`1136975`). The official embed for the artist’s edition (`1220058196`) also returned a Bandcamp Client Challenge in automated Brave testing. The red-cross failure reported in Brave and Safari could not be isolated.
- The artist approved removing the embed and its reserved space. The original cover and “Listen on Bandcamp ↗” beneath the album description both open the artist’s album page. The H-4 attribution and HIDE031 reference remain in place. Verified the cover, link targets, accessible names, keyboard focus and layout at 320, 390, 768 and 1440 px.
- Release tag `v1.0.1` identifies the Bandcamp hotfix on the GitHub Pages `main` / root source. `v1.0` retains the previous release, and `rollback-pre-v1.0` remains at `7b97348`.

## v1.0.2 · Touch navigation and heading focus

- View titles still receive focus on navigation. A shared focus rule suppresses their outline after pointer input and on an initial visit from a touch device, even if the browser marks the heading as `:focus-visible`. Keyboard navigation gives the focused title a visible outline. Interactive controls keep their existing focus styles.
- Verified navigation, return focus and scroll, browser history and photo-viewer focus across all 18 views at 320, 390, 768 and 1440 px in local browser tests. The Instagram in-app browser on iOS remains to be verified on device.
- Release tag `v1.0.2` identifies this focus hotfix on the GitHub Pages `main` / root source. `v1.0.1` and `rollback-pre-v1.0` remain available.

## EDITORIAL_REFINEMENT_002 · P1 and P2

- Local baseline is `gestural-01` at `e7c20ac`, the known published v1.0.2. The rollback tag `rollback-pre-v1.0` resolves to `7b97348`. No commit or publication.
- P1. Unified Instagram in the 18-view site and historical Contact. The artist’s Bandcamp album remains the listening destination, and the H-4 link identifies the label edition in the release chronology. Instagram, the artist’s Bandcamp album and SoundCloud returned HTTP 200. SoundCloud resolves to the FUNA profile. The public mailto matches the curatorial record and historical Contact. Mail delivery was outside the check.
- Tommaso Gallina’s credit appears only under the Udine live photographs. Confirm the Udine session, Kraken and Tráctaro records, NaDaN’s Guanaqueros and Into the Wild selections, and the About and Press portraits. Keep Felipe Mardones’s general festival credit distinct from attribution of the specific Kraken photographs. The Espacios Resonantes HTML has 11 photographs and a programme poster. The curatorial record’s count of 12 photographs needs reconciliation.
- P2. Removed 45 oblique arrows from link text and kept the functional return arrows. The comparison at `/prototype/editorial-links.html` uses five real links per surface for each alternative. Global typography awaits approval.
- Static checks passed for all 18 views, 96 internal links, the link samples and the original press file. The homepage, historical Contact, comparison and press file returned HTTP 200 locally. The six-width browser audit follows approval and integration of the editorial proposals.

## EDITORIAL_REFINEMENT_002 · Integration and consolidated validation

- Applied the approved fine underline to editorial links, including record labels and social links. Navigation retains its existing hover, focus and current-view treatments. The comparison is now in the Git-ignored development file `.development/editorial-links.html`, outside the public candidate.
- Removed the four numbered work headings, aligned subtitle and metadata order, and named documentary links by content. Applied the approved second sentence in FUNA’s album description and the Development and Early sound research labels. Kept the approved Tráctaro and NaDaN wording. Corrected the Espacios Resonantes inventory and recorded open attribution in CURATORIAL.md.
- Added the homepage canonical for `https://laikarei.com/`. Work-specific Open Graph pages are deferred to Gesture 02 / v2.0. Press photos retains the original download and contextual return.
- The consolidated Brave audit passed 108 combinations of 18 views at 320, 390, 768, 850, 851 and 1440 CSS px, without horizontal overflow. Verified 96 internal links, light and dark contrast, native keyboard focus, emulated touch navigation, browser history and contextual returns, 10 gallery viewers, and the original press file through a browser download.
- Both MP4s played and sought in Brave with HTTP 206. Both YouTube embeds loaded with HTTP 200, tore down on departure and advanced playback when started from the embedded player in automation. Physical touch devices, the Instagram in-app browser and real screen readers remain outside this run.
- Candidate awaits final approval on `gestural-01`. No commit, push or deployment.

## v1.1.0 · Final candidate

- Guanaqueros now shares the three-record navigation used by the other NaDaN records. Removed the duplicate Process and Encounter navigation. The existing headings still anchor `#nadan-process` and `#nadan-encounter` in the continuous nine-photo sequence, with the original captions, credits, grid and viewer.
- About / Contact keeps the general address, Instagram, Bandcamp and Press photos, and uses the Mastodon profile already linked from historical Contact. FUNA has its own visible mailto alongside Instagram, Bandcamp and SoundCloud. Historical Contact keeps the general address.
- Incremental Brave checks at 320, 390 and 1440 CSS px passed for both historical fragments, focus and scroll, navigation between NaDaN records, browser history, the viewer and contextual returns, the two contact lists and horizontal overflow. All nine Guanaqueros photographs matched their local bytes over HTTP. Reviewed the Guanaqueros layout at 390 and 1440 px. Mail delivery, physical devices, Instagram’s in-app browser and real screen readers were outside this check.
- Review at `http://127.0.0.1:8011/`. The v1.1.0 candidate remains on `gestural-01` pending explicit publication approval.

## Suggested local preview
From repository root: `python3 -m http.server 8000 --bind 127.0.0.1`
Original: http://127.0.0.1:8000/
Prototype: http://127.0.0.1:8000/prototype/
Stop server with Ctrl+C. If port 8000 is occupied, choose a free port.
