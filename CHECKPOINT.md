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

## G02.001 · Cover study

- The independent branch `design-v2` starts at the published v1.1.0 commit `13ecb90`. Its working tree is isolated from the editorial branch.
- The artist approved `Kwisatz Haderach.jpeg` as the source. It is 1414 × 2121 pixels, 165,159 bytes, with embedded sRGB IEC61966-2.1. The repository copy matches the source byte for byte. `#141B25` was the most frequent RGB value in each of the four 12-pixel peripheral bands. A near-exact browser WebP test was larger than the JPEG. Smaller encodings altered the grain, so the JPEG is the only stored image.
- A places the work on a central axis with navigation below. B gives the identity more scale and displaces the work to the right. C uses the largest image and pushes navigation to the edge. The comparison is at `http://127.0.0.1:8022/prototype/g02-001/`.
- Checked each composition in Brave at 390 × 844 and 1440 × 900. All five links and returns passed by keyboard in each composition at both sizes. All three fit without overflow at 320 × 740. The artwork retained its 2:3 ratio and the 17 inner views match v1.1.0 byte for byte in the HTML. Physical devices and real screen readers were outside this check.
- Awaiting composition selection. No commit, push or deployment.

## G02.002 · Chromatic continuity

- Measured all four edges and corners in the original JPEG and in Brave’s sRGB canvas. The mode and channel medians in the 12-pixel band are `#141B25` (20, 27, 37). The decoded source varies up to −1/+2 levels in each channel. The JPEG retains its embedded sRGB IEC61966-2.1 profile and its original bytes.
- Kept the uniform background at `#141B25`. In Brave with sRGB output the surface and almost all rendered boundary pixels agree. With forced Display P3 output on desktop, the surface rendered as `#151B24` and the boundary as `#161B24`. The one-level red offset can appear as a line. Source variation also remains independent of the output profile.
- The optional browser presentation at `/?cover=a&edge=soft` feathers only the outer eight source pixels. The uniform presentation remains at `/?cover=a`. The same parameter can be used with B or C, with no change to the selected composition. No image derivative is stored.
- Verified at 390 × 844 and 1440 × 900 in Brave with sRGB and Display P3 output. Under Display P3 the alternative matched the background at 1,488 of 1,494 measured perimeter pixels on mobile and all 1,976 on desktop. Typography, positions, image dimensions and navigation geometry matched across presentations. Physical displays were outside this check.
- No commit, push or deployment.

### Extended CSS mask comparison

- The dev comparison at `http://127.0.0.1:8022/prototype/g02-002/` holds the reference and the reversible `?edge=8`, `?edge=15` and `?edge=22` presentations. Each percentage is measured inward from each edge along that axis. The CSS keeps the entire luminous form, including its upper tip, in a fully opaque region. The original JPEG, `#141B25` background and cover layout are shared by all three.
- Checked the complete covers in Brave at 390 × 844 and 1440 × 900 with sRGB and Display P3 output. In the sampled two-dimensional peripheral dark field under P3, the mean absolute RGB deviation from the page background fell by 24%, 44% and 54% on mobile, and 28%, 44% and 60% on desktop. The 22% mask gave the broadest transition. The rendered luminous samples across all three changed by at most one RGB level, with the same compositor rounding at all widths of mask.
- No overflow or layout change. Perceptual confirmation on a physical display remains with the artist. No push or deployment.
- The artist selected the 22% mask. It is now the default throughout the cover study. The unmasked reference and the other widths remain available in the G02.002 development comparison.

## G02.003 · Typographic identity

- The development comparison at `http://127.0.0.1:8022/prototype/g02-003/` presents the same composition at 390 × 844 and 1440 × 900. A keeps the control at 27 / 46 px. B scales it by 25% to 33.75 / 57.5 px with the same weight. C scales it by 50% to 40.5 / 69 px, opens tracking from −.065em to −.025em and requests weight 300 with synthesis disabled. Brave uses Arial Regular (effective weight 400) for all three because the installed Arial has no Light face.
- Compared against the accepted G02.002 geometry. The top-left title anchor, image position and scale, navigation, text color, background and 22% mask matched at both widths in every variant. No horizontal or vertical overflow. The controls switched all six preview combinations.
- The targeted 320 × 740 check passed for all three. Each title stayed on one line and left the image and navigation in the same position. The existing navigation wraps to two lines at this width.
- Added D, Editorial abierta, to the existing comparison. It shares B’s 33.75 / 57.5 px scale and weight 400, with Arial and tracking of −.025em. The title occupies 133.11 px at 320 and 390 CSS px and 226.78 px at 1440 CSS px, fitting on one line at each width.
- D is the provisional identity for G02.004. The four type variants remain available in the G02.003 comparison.

## G02.004 · Navigation rhythm

- The development comparison at `http://127.0.0.1:8022/prototype/g02-004/` presents three distributions at 390 × 844 and 1440 × 900. A retains the existing centred group and remains the default. B distributes the links through a wider centred band. C groups the projects at the left margin and aligns About / Contact to the right, with a second line when required.
- Kept the link typography, order and focus styles, provisional identity D, and the 22% mask. At 320 × 740 in Brave, all three distributions had five named links in a navigation landmark, visible keyboard focus, 44 px link heights and working routes and returns. There was no page overflow. Physical devices and real screen readers were outside this check.
- No push or deployment. Awaiting a navigation selection.

## G02.004c · Central identity

- The [local comparison](http://127.0.0.1:8022/prototype/g02-004c/) includes the previous cover as the control. G centres the name on the image and navigation axis, with the original artwork position and scale. H keeps the artwork scale and joins the name and navigation directly below it. I brings all three elements inward and scales the artwork down proportionally, with the navigation in the dark margin below the last luminous form.
- The new compositions use Arial 400, −.025em tracking and a fluid title size of 27 px at 390 px and 40 px at 1440 and 1920 px. They share the original JPEG, 22% mask, background and link typography. The 17 inner views match the pre-study HTML.
- Brave checks passed at 390 × 844, 1440 × 900, 1920 × 1080 and 320 × 740. The artwork retained its ratio, G and H retained its scale, and all five links had accessible names, visible keyboard focus and contextual returns. No overflow. Physical devices and real screen readers were outside this check.
- Awaiting a composition selection for G02.005. No push or deployment.

## G02.004d · Central composition refinement

- I, Núcleo central, is now the default at `http://127.0.0.1:8022/`. The [local comparison](http://127.0.0.1:8022/prototype/g02-004d/) preserves the previous I geometry as a control with the same layer correction.
- The masked image created its own stacking context and painted over the navigation where I’s negative margin overlaps the image box. Inspection found no pseudo-elements or opacity changes on the text. An isolated grid now places the masked image at layer 0 and the title and navigation at layer 1. The CSS mask remains on the image alone.
- The name is Arial Regular, −.025em, and interpolates from 27 px on mobile to 34 px on desktop. Added 20 px between the title block and artwork on desktop, with the mobile interval preserved. The image and navigation match the previous I coordinates and dimensions at all four checked sizes. The JPEG and the 22% mask are unchanged.
- At 320 × 740, 390 × 844, 1440 × 900 and 1920 × 1080 in Brave, all five links had the same peak rendered colour (`#E5E3D7`). Compared with the image hidden, their bright glyph pixels differed by at most one channel level. Verified full pointer targets, keyboard focus, routes, returns and no overflow. The 17 inner views match the pre-refinement HTML.
- Awaiting approval to freeze the cover before G02.005. No push or deployment.

## G02.004e · Discrete navigation

- The [local comparison](http://127.0.0.1:8022/prototype/g02-004e/) shows I refined as the unchanged default control, the closed cover, and two open states. A is a right-aligned disclosure over the same surface. B uses the full viewport with the same background colour. Both reuse the five existing project links in a native dialog.
- When closed, the study places Laika Rei and the two-line menu at the top, the original masked JPEG in the centre, and the general email and the v1.1.0 Instagram, Bandcamp and Mastodon links at the bottom. On narrow screens the social links can wrap onto a separate right-aligned line. No social icons or arrows.
- Brave checks passed at 320 × 740, 390 × 844, 1440 × 900 and 1920 × 1080 for closed and open states, accessible names, the five links, focus order, Escape and focus return. No overflow. The artwork and all 17 inner views are unchanged.
- G02.005 is paused pending cover selection. The unfinished FUNA files are held outside the worktree at `/tmp/laikarei-g02-preview/funa/paused/`. No push or deployment.
- Consolidated the discrete cover as the design-v2 default: A above 700 CSS px and B at 700 px and below. I refined remains the control at `/?central=i`. The identity uses Arial Regular at 24 / 30 px and retains `#E5E3D7`. The lower links use Arial Regular at 12 / 13 px and `#A9ADB3` (7.68:1 on `#141B25`), returning to the main colour on hover and keyboard focus.
- At 320, 390, 1440 and 1920 px in Brave, confirmed the responsive menu, the 44 × 44 px trigger, the 32 px lower link heights, focus, Escape and all five routes and returns, without overflow. The artwork, scale, background, 22% mask and left/right footer alignment are retained.

## Gesture 02 · Cross-project colour study

- The [local comparison](http://127.0.0.1:8022/prototype/g02-chroma/) previews Home, FUNA, Kraken, Tráctaro, NaDaN and About / Contact. The opt-in `?chroma=a`, `?chroma=b` and `?chroma=c` settings persist through fragment navigation and apply through CSS variables. Records inherit their parent work’s surface. The approved cover is the shared reference, and the default site remains outside the study.
- A uses `#141B25` throughout. B keeps the RGB channel intervals of `#141B25` and changes brightness slightly by project. C keeps similar perceived lightness while shifting subtly towards violet, cool blue, warm umber, cool green and grey violet. All three share `#E5E3D7` and `#A9ADB3` for text.
- In the six representative views at 390 and 1440 CSS px, Brave measured a minimum text contrast of 7.02:1. The biography and project text kept their line lengths and positions. The photographs use the same source, geometry and rendering properties. All view markup matches the pre-study HTML.
- A is the provisional Gesture 02 base. The cover, all project and record views, menus and photo viewer share the CSS surface and text variables. B and C remain explicit previews. The separators and viewer control borders use separate shared colours. No image, video or view markup changed.
- Verified the adopted palette on the six representative views and the Udine gallery at 390 and 1440 CSS px. Default secondary text measured 7.68:1. The viewer used the shared surface and returned keyboard focus to the photograph on Escape. Photo sources and rendering properties matched the previous study. No push or deployment.

## G02.005a · Common Navigation

- The cover presents the five project and contact links in a responsive dialog. Interiors currently use the shared header and work register. Documentary views also retain their local sibling navigation and contextual returns. These three entry points are the baseline for the navigation study. The grid and FUNA composition remain paused.
- FUNA’s main view now uses the cover’s two-line control, dialog, typography and margins. Laika Rei returns to the cover. The five project links are hidden until opening; FUNA is identified by `aria-current="page"` and a fine underline. The menu opens at the upper right on desktop and fills the viewport on mobile. No header separator.
- The [local comparison](http://127.0.0.1:8022/prototype/g02-005a/) offers the previous and current header at 390 × 844, 1440 × 900 and 1920 × 1080. The main view’s content, widths, heights and spacing within the composition match the control. Its absolute position follows the new header height. The other views and contextual links retain their markup.
- Brave checks passed at the three requested sizes for menu semantics, keyboard activation, visible focus, Escape and focus return, navigation to Kraken, browser back and forward, and return home. Awaiting approval before extending the header to other projects. No push or deployment.

## G02.005 · FUNA editorial sequence

- The [local preview](http://127.0.0.1:8022/prototype/g02-funa/) shows one reversible composition at 390 × 844, 1440 × 900 and 1920 × 1080. The sequence opens with the Udine performance photograph and moves to the smaller project title and existing introduction. The sleeve has an independent position next to the listening material. Release, Udine and Vocal research follow in a staggered sequence with space between entries rather than rules.
- The experiment uses the existing FUNA markup, colour and common navigation. A CSS rule hides the repeated H-4 eyebrow; H-4 remains visible and linked in the release entry. Titles, copy, dates, credits, resources and fragments are intact. The direct Bandcamp album and FUNA contact links remain available. The comparison can be dismissed by removing `?funa=sequence`.
- At the three requested sizes, verified photo-first geometry, unchanged image proportions and source files, no horizontal overflow, keyboard opening and closing of the photo viewer and Vocal research, Udine documentation and contextual focus return. The historical `#protophony` fragment still opens Vocal research. No push or deployment.

## Gesture 02 · Integrated candidate

- The [local site](http://127.0.0.1:8022/) opens the approved G02.004e cover. The same responsive menu is now used throughout the interiors, with the current project marked in its records. Contextual record links and returns are retained.
- FUNA’s photo-first sequence is now the default. Kraken brings the existing CEINA video link beside the reservoir photograph and keeps the device diagram and dossier together. Tráctaro adds two existing CEINA photographs to its opening sequence. NaDaN starts with `root_1.webp`, followed by the encounter photograph and the existing access to the audiovisual studies. The project overviews use spacing in place of several rules.
- Verified the changed openings, About / Contact and the common menu in Brave at 320, 390, 768, 1440 and 1920 CSS px without horizontal overflow or changes in photo proportions. Checked documentary links and focus return, the two newly exposed photo-viewer paths, Vocal research, and the original video references. Video playback was outside this incremental check. The visible copy and link destinations match the pre-integration inventory.
- The candidate awaits final approval. No push or deployment.

## G02.008 · Structural reduction

- The [local site](http://127.0.0.1:8022/) now uses the same opening sequence for FUNA, Kraken, Tráctaro and NaDaN. An uncropped photograph and its counter precede the moderate title and a single left-aligned text column. The approved cover, common header, background, media, links, credits and documentary views are retained.
- Checked the four changed views at 320, 390, 768, 1440 and 1920 CSS px in Brave. Verified one photo at a time, original proportions, shared column dimensions, keyboard controls, viewer focus return and no horizontal overflow. A touch-emulated swipe advanced the photograph without opening the viewer. The documentary return preserved the selected photograph and focus. Physical touch devices were outside the check.
- G02.007 is retained in `/tmp/laikarei-g02-preview/g02.007/`; its original style files are still in the worktree. No push or deployment.

## G02.009 · Editorial consolidation specimen

- The [opt-in preview](http://127.0.0.1:8022/?editorial=1) changes only the cover, its shared menu when on the three trial views, Kraken and the NAVE residency. The three views keep the approved content and routes from v1.1.0. Other views retain their existing styles.
- The menu uses the cover image initially, keeps its vertical list fixed during pointer and keyboard previews, and follows links directly on touch. Kraken and NAVE share the `#D5D8DB` documentary surface, with one photo, original captions and a 640 px reading column. Event headings link to the same records, and NAVE preserves all eight photos.
- Checked the candidate at 390 and 1440 px, overflow at 320 px and proportions at 1920 px in Brave. Verified hover, preview on focus, Escape and focus return, direct emulated touch, and the NAVE viewer and contextual return. Contrast on the mineral surface is 12.10:1 for primary text and 6.06:1 for secondary text.
- The official Authentic Sans 90 Regular OTF rendered in a separate in-memory comparison. Accented Spanish characters are present; the middle dot and arrows are absent. The OTF has a Preview & Print embedding flag and the foundry recommends Pro for web use. Arial remains the candidate font pending a web font licence. No commit, push or deployment. Awaiting approval.

## Gesture 02 · Final consolidation / Intervention 01

- Review the [local candidate](http://127.0.0.1:8022/) on `design-v2`, based on v1.1.0 (`13ecb90`). The primary URL uses the consolidated cover, full-screen menu and mineral document layout without query parameters. Earlier study files remain available in the worktree.
- Existing text and media are redistributed by record. Kraken’s complete Sound design section is in NAVE. Tráctaro’s sound research and bodily procedures are in Early sound research and NAVE. FUNA’s composition method and vocal research use their existing fragments. NaDaN’s process text is in Guanaqueros and its audiovisual descriptions sit with the videos.
- Brave viewport checks covered Home, all four projects, About / Contact and NAVE at 390 and 1440 px, overflow at 320 px and proportions at 1920 px. Verified full-screen menu previews, focus and Escape, gallery captions and viewer return, chronology links and the historical Encounter fragment. Compared the IDs, media references and external destinations with v1.1.0. Media playback and physical devices were outside the review.
- Awaiting visual approval before Intervention 02. Production, publication settings and rollback are intact.

## Gesture 02 · Final consolidation / Intervention 02

- The [local candidate](http://127.0.0.1:8022/) on `design-v2` includes the nine approved refinements. Each project opens with one photograph. The additional NaDaN image is now in Guanaqueros. Udine and the other photographic records use continuous grids. The relocated process texts and source links remain in their corresponding records.
- Brave checks at 390 and 1440 px covered the changed compositions, contextual menu backgrounds, keyboard and pointer previews, Escape, focus and scroll return, the photograph viewer and Release links. Checked overflow at 320 px and verified that all existing media references and fragment IDs remain present. Playback and physical devices were outside the review.
- Awaiting approval before Intervention 03. No commit, push or deployment.

## Gesture 02 · Final consolidation / Intervention 03

- The [local candidate](http://127.0.0.1:8022/) on `design-v2` includes the 13 requested corrections. It defaults to slate B with 6% static grain on the interior surface. The [in-place comparison](http://127.0.0.1:8022/?compare=1#tractaro-initiation) exposes A, B, C and the mineral control. The lowest calculated contrast is 4.66:1; B at 6% gives 8.15:1 for primary text and 6.24:1 for secondary text.
- Brave passed 147 route/width combinations across 21 views at 320, 390, 768, 850, 851, 1440 and 1920 px. Verified image proportions and overflow, contextual menu geometry, pointer and keyboard previews, emulated touch, Escape, focus and scroll return, viewer fit and original size, contextual links and history. Compared the 69 historical IDs, base metadata and 29 existing external destinations with v1.1.0.
- Both press downloads match the source files. The added portrait is the supplied matching 941 × 1672 PNG, preserved byte for byte. Verified local MP4 metadata, the R2 MP4 response and YouTube player insertion and teardown. Full external playback and physical devices were outside the browser check.
- HEAD requests confirmed 24 of 28 HTTPS destinations. Four existing references remain unconfirmed: CEINA PDF and Mirabilia timed out, CineChile returned 403 and Instagram returned 429. Their approved destinations remain recorded in the corresponding views.
- Remote main and `v1.1.0` point to the stable release commit `13ecb90`. Rollback `v1.0.2` resolves to `e7c20ac`. `git diff --check` passed. Awaiting explicit authorization to publish v2.0.

- Removed Mastodon from About / Contact and the historical contact page after the audit. The candidate cover already links to YouTube.

## v2.0 · Final adjustments

- The [local candidate](http://127.0.0.1:8022/) uses `#141B25` and 6% static monochrome grain across all page backgrounds. The 22% cover mask and the Laika Rei home links are intact. The identity has no hover underline or fill.
- Brave incremental checks passed at 390 and 1440 px for the shared surface and grain, identity hover and focus, identical 44 × 44 px positions for the open and close controls, and All works with contextual previews, focus and scroll return. No repeat of the full audit, commit, push or deployment.

## v2.0 · Editorial close

- The cover uses one continuous layer of 6% static monochrome grain over the background and Kwisatz Haderach, below the identity and navigation. The source JPEG, 22% mask and cover geometry are preserved. The change is scoped to the closed cover.
- Incremental Brave checks at 390 and 1440 px confirmed the layer order, the visible grain over the artwork and the original image proportions. Reviewed the English copy across the 21 candidate views and historical pages, including documentary captions and credits. Editorial suggestions are pending approval; the HTML copy has not been edited.

## v2.0 · Closing adjustments

- [Default candidate](http://127.0.0.1:8022/) and [compact navigation margins](http://127.0.0.1:8022/?margins=compact). Compact is query-only, with 24 px desktop and 16 px mobile margins. The continuous 6% cover grain and 22% mask were already present.
- The cover and FUNA use `https://soundcloud.com/funa-188217911`. Tráctaro’s documentary video, player and video link were removed. The official GAM programme, record and contextual return remain available. The editorial inventory differs only by the added SoundCloud label and removed Tráctaro video labels. Editorial proposals still await approval.
- Incremental Brave checks passed at 390 and 1440 px, with no overflow at 320 px on the checked views. The default and compact modes preserve the tested photograph and reading-column geometry. Open and close controls retain matching 44 × 44 px hit areas. No commit, push or deployment.

## v2.0.0 · Release candidate

- FUNA’s release links the H-4 imprint in the existing metadata and names the artist’s Bandcamp directly. The sleeve opens the photograph viewer. External channel labels use their names, and the Udine concert credit appears once between the 18 September photographs and the Collective Production Session.
- The targeted release check and `git diff --check` passed. The stable rollback is `v1.1.0` (`13ecb90`); the earlier rollback `v1.0.2` (`e7c20ac`) is also retained. Publication was explicitly authorized.

## v2.0.0 · Published

- GitHub Pages deployed `main` at `e64845e6bb72fd5a71095caf0dcba64bf704d14d`, tagged `v2.0.0`. The [Pages run](https://github.com/laikarei/laikarei/actions/runs/51697499703) completed successfully.
- Verified that [laikarei.com](https://laikarei.com/) served the release HTML, contact page, styles, gallery script, artwork, grain and press portrait byte for byte. Verified release link labels, both Bandcamp destinations, access to the sleeve viewer and the single Udine concert credit in the published HTML.
- The previous published release remains available as `v1.1.0` (`13ecb90`) for rollback. `v1.0.2` (`e7c20ac`) is also retained. The Pages source, custom domain, HTTPS and infrastructure settings were preserved.

## v2.0.1 · Hotfix candidate

- Based on published `v2.0.0` (`e64845e`). The cover and FUNA footers align left on mobile at 16 px, with a 10 px vertical gap and unchanged touch targets. Archive has 32 px before its first entry.
- Verified at 320 and 390 px in Brave touch emulation with a single tap into each work, the dimmed contextual background, no square highlight on the X, and keyboard navigation. At 1440 px, verified the existing footer geometry, pointer and keyboard previews, Escape, focus and scroll return. `git diff --check` passed.
- [LAN candidate for iPhone](http://192.168.1.29:8022/) on the same Wi‑Fi. Instagram’s physical iPhone browser remains to be checked. No push or deployment.

## v2.0.1 · Release candidate

- The favicon uses a square crop of the central luminous fragment of Kwisatz Haderach. The original JPEG is unchanged. Verified the 16 px and 32 px ICO frames, the 32 px PNG and both icon declarations on the main and historical pages. Brave registered the new ICO as the tab icon at both sizes.
- Includes the four previously validated mobile hotfix changes. The physical iPhone check in Instagram is still pending. The published rollback is `v2.0.0` (`e64845e`). Publication was explicitly authorized.

## v2.0.1 · Published

- GitHub Pages deployed `main` at `b514d35c82ebb060afc74ba9eb741c11aa9ec1fd`, tagged `v2.0.1`. The [Pages run](https://github.com/laikarei/laikarei/actions/runs/51702676078) completed successfully.
- Verified that [laikarei.com](https://laikarei.com/) served the committed page HTML, hotfix stylesheet and both favicon files byte for byte. Brave registered the public favicon at 16 px and 32 px.
- `v2.0.0` (`e64845e`) remains available for rollback. The physical iPhone check in Instagram is still pending.

## v2.0.2 · Cover assets

- The favicon uses the full, uncropped Kwisatz Haderach JPEG at full icon height, with `#141B25` side fill. The ICO includes 16, 32 and 48 px frames and the PNG is 32 px. Verified all three sizes against light and dark browser backgrounds and confirmed favicon registration in Brave.
- The 1200 × 630 sRGB Open Graph JPEG centres the entire artwork on `#141B25` under the site's 6% static grain. The Open Graph and Twitter image URLs use HTTPS. The page title, descriptions and canonical are preserved.
- Release rollback is `v2.0.1` (`b514d35`). `v2.0.0` remains intact. The physical iPhone check in Instagram is still pending. Publication was authorized.

## v2.0.2 · Published

- GitHub Pages deployed `main` at `f389fc2079f3dec301479fb5b3a9e89e2aa9a21d`, tagged `v2.0.2`. The [Pages run](https://github.com/laikarei/laikarei/actions/runs/51704099571) succeeded. Verified the public metadata, favicon and 1200 × 630 Open Graph image. The rollback is `v2.0.1` (`b514d35`).

## Editorial and visual refinement · 25 December 2026

- [Local candidate](http://127.0.0.1:8022/) on `design-v2`, based on public `v2.0.2`. Implemented the four opening captions, FUNA’s radio record and ONE WORLD entry, SEO copy, the two distinct silver portraits, the three-photo Udine concert sequence and the cover/Contact email separation.
- Brave passed at 320, 390, 768 and 1440 px. Verified image geometry, the three-photo sequence, viewer and download resources, radio and press returns, menu scroll restoration and cover positioning without overflow. The fourth Udine asset remains in the repository. The portrait sources available for the supplied stills were PNG at 941 × 1672, and their bytes were kept.
- Fango Radio and ONE WORLD metadata were confirmed. The HKCR episode title and upload place it on 2 March 2026. Its supplied track credit was not independently confirmed. Massive Scrolls confirms the mix and Arche; 7 November is the supplied date. The supplied Grey Clay Radio episode URL was not confirmed, and the draft omits the episode date and track title.
- `git diff --check` passed. No commit, push or deployment for this refinement. The physical iPhone check in Instagram is still pending.

## v2.0.3 · Release candidate

- Consolidates the eight refinements of 25 December. The About / Contact portrait retains its position, dimensions, proportions, viewer and alternative text. Its single-image counter and repeat caption were removed. Brave passed checks at 320, 390, 768 and 1440 px, including navigation, image geometry, the photo viewer, contact links, radio and press returns, and downloads. SEO, Open Graph, favicon and `git diff --check` passed.
- Radio evidence pending: the supplied *Hypervoid feat. Julia Rhizoma* credit for HKCR's 2 March episode, and the proposed 7 November 2026 air date for Massive Scrolls. The site omits both fields. The supplied Grey Clay Radio episode URL [Anakronism 27](https://www.mixcloud.com/greyclayradio/anakronism-27/) is still unverified, as is the contributor credit. The candidate marks the reference pending and links to the verified [station profile](https://www.mixcloud.com/greyclayradio/).
- Publication was explicitly authorized. The rollback is `v2.0.2` (`f389fc2`). The physical iPhone check in Instagram remains pending.

## v2.0.3 · Published

- GitHub Pages deployed `main` at `3187c6243216a9adc9b992fae91ed19028b89dc8`, tagged `v2.0.3`. The [Pages run](https://github.com/laikarei/laikarei/actions/runs/51841830939) completed successfully.
- Verified the public HTML, stylesheet, portraits and original downloads against the release. Brave confirmed the captionless About / Contact portrait, the permanent identity, the mail link and the active favicon. The SEO and 1200 × 630 Open Graph image also match the release.
- `v2.0.2` (`f389fc2`) is the rollback. Radio references still pending confirmation remain documented above.

## Author, project and professional contact · Local candidate

- Based on published `v2.0.3` (`3187c62`). The cover retains Instagram at its established position. FUNA groups Instagram, Bandcamp, SoundCloud and YouTube above its project email and restores the standard contextual All works button. About / Contact keeps the professional email and Press Photos. Historical Contact keeps the same professional email.
- Bandcamp, SoundCloud and YouTube returned public FUNA page titles. Both site views retain the existing `@fffuuunnnaaa` Instagram destination; Instagram returned HTTP 429 during external verification. Verified both mailto addresses and the unchanged destinations of the documentary and discographic records.
- Brave passed at 320, 390, 768 and 1440 px, including mobile wrapping, unchanged cover geometry, the 8 px email gap, contextual photo, focus and scroll return, and Press Photos navigation. `git diff --check` passed. No commit, push or deployment.

## Cover without external links · Final local candidate

- Removed the cover's Instagram link and its footer container. Cover padding retains the previous artwork position and scale. The 6% grain, 22% mask, identity and menu are preserved. FUNA retains its four platforms and project email, and About / Contact retains the professional email and Press Photos.
- Brave matched the preceding candidate's cover, artwork, title, hamburger and open-menu geometry at 320, 390, 768 and 1440 px, with default and compact margins. Verified the retained contact links and menu dismissal. `git diff --check` passed. No commit, push or deployment.

## v2.0.4 · Release candidate

- Consolidates the approved link-free cover and the separation between FUNA platforms and professional contact. The final validation passed at 320, 390, 768 and 1440 px, including mobile touch navigation, contextual menu and focus return, both mailto addresses, Press Photos links and downloads, SEO, Open Graph and favicon. The changed site files match the approved local candidate.
- `git diff --check` passed. The previous stable release is `v2.0.3` (`3187c62`). Publication was explicitly authorized.

## v2.0.4 · Production verification

- GitHub Pages deployed `ce85cf303752215d58e8aa9dbc7662d33c8b10fa` from `main`, tagged `v2.0.4`. The [Pages run](https://github.com/laikarei/laikarei/actions/runs/51847599523) succeeded.
- Production checks passed at 390 and 1440 px, including cover layout, contextual navigation, FUNA and professional contact links, Press Photos, SEO, Open Graph and favicon. Eleven public resources matched the release files.
- Instagram returned HTTP 429 during external verification. The existing FUNA destination is preserved. Rollback remains `v2.0.3` (`3187c62`).

## v2.0.5 · Circular favicon

- The full Kwisatz Haderach JPEG is centred within a circular favicon on `#141B25`, with transparent corners. Checked the 16, 32 and 48 px ICO frames and the 32 px PNG in Brave against light and dark backgrounds. The luminous detail is subtle at 16 px on dark tabs.
- All existing favicon declarations use `?v=2.0.5` to refresh cached icons. The public copy omits the pending notices for the Grey Clay Radio entry, CEINA performance dates and Kraken photography credits. The source JPEG and Open Graph asset match `v2.0.4`. `git diff --check` passed. Rollback is `v2.0.4` (`ce85cf3`).

## v2.0.6 · Editorial refinements and favicon

- Applied the approved FUNA, Kraken, Tráctaro, NaDaN and About / Contact copy. Removed the overlapping Santiago introduction from Archive and retained its collective-work and release references. The four opening captions include the country. Documentary captions, alternative text and credits retain their existing content.
- Added a circular favicon with SVG, PNG and ICO fallbacks. Checked the 16, 32, 48 and 64 px raster sizes on light and dark backgrounds. The cover and Open Graph artwork match the previous release.
- Brave passed layout checks for 22 views at 320, 390, 768 and 1440 CSS px. Checked the contextual menu, keyboard and emulated touch navigation, viewer zoom and focus return, history and both original Press photos downloads. Verified 39 fragment references, 99 local HTTP resources, the SEO declarations and versioned icon URLs. Some existing third-party links limited automated HTTP verification.
- Publication was authorized. The previous stable release and rollback reference is `v2.0.5` (`c5c78bf`).

## Technical documentation 001 · TRANSDUCTION 001

- Local candidate on `design-v2` at stable `v2.0.6` (`730f675`). The server is running on port 8022. Review [NAVE](http://127.0.0.1:8022/#kraken-process) and [Sound design](http://127.0.0.1:8022/#kraken-sound).
- Added the supplied Max/MSP screenshot. The artist corrected the date of the study to 2022, the year of the residency. Its 859 × 769 PNG preserves the patch pixel for pixel after removal of the four outer toolbars. The figure follows the original device diagram and dossier citation and precedes the residency links. The original HTML outside the insertion matches v2.0.6.
- Brave passed the two fragment routes, centring, proportions, caption weight, viewer at 1:1 and focus restoration at 320, 390, 700, 701, 768 and 1440 CSS px. Reviewed desktop and emulated mobile screenshots at 1440 and 390 px and verified horizontal scrolling in the mobile viewer. Fine patch labels require the 1:1 viewer on mobile. `git diff --check` passed.
- Changed `index.html`, `css/gesture-02.css`, `assets/kraken/nave/transduction-001.png`, `DESIGN.md` and this checkpoint. The artist authorized a local commit on `design-v2`. Publication remains pending.

## v2.0.7 · Spatial refinement 001

- Initial production was verified against `dd5693b`. The `design-v2`, `main` and `origin/main` refs agreed at that commit before work. Rollback is the previous public commit `dd5693b`. The earlier `v2.0.6` tag remains at `730f675`.
- At 701 CSS px the reading measure goes from 343.48 to 660 px. The main photo, gallery, diptych and embedded video fields go from 560.80, 476.67, 434.61 and 469.66 px respectively to 676 px. These equal their values at 700 px. The fields retain their original measures at 320, 390, 1440 and 1920 px.
- Measured changes include 6 → 8 px from opening photo to caption, 22 px (32 px in FUNA) → 24 px from work header to description, and 0–36 → 16–36 px above record openings. NAVE measures 28 → 40 px from the last gallery row to Sound design, 53.5 → 40 px from dossier text to the patch, 6 → 12 px from the patch to its caption, and 28 → 32 px from the caption to links. The study fills 100% of the column, up from 85% on desktop. Archive and Contact measure 22 → 40 px. FUNA uses the reading-column edges in both navigation margin variants.
- Brave measured all 22 views at 320, 390, 520, 600, 700, 701, 768, 1024, 1440 and 1920 CSS px without horizontal overflow. Compared renders at 390, 701, 768 and 1440 px, with byte-identical cover screenshots. Tested keyboard and emulated touch navigation, compact margins, contextual return, focus, the viewer at 1:1 and the geometry of the embedded CEINA player. All 16 record URLs opened directly at 390 and 1440 px, and both Press Photos downloads matched their originals. Fine patch labels on mobile use the viewer. The approved stacking changes still reflow individual media at their existing breakpoints.
- The HTML changes are limited to the study label and the derivative reference and dimensions. Pixel comparison verified the derivative removes only 55 rows of uniform background. The original, approved gallery grids, texts, links, scripts, metadata, favicon and curatorial record remain intact. `git diff --check` passed. Direct publication of the single commit and new tag was authorized.

## Suggested local preview
From repository root: `python3 -m http.server 8000 --bind 127.0.0.1`
Original: http://127.0.0.1:8000/
Prototype: http://127.0.0.1:8000/prototype/
Stop server with Ctrl+C. If port 8000 is occupied, choose a free port.
