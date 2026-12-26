# Ogo Studio website architecture

December 26, 2026 · approved two-game release · [Issue 1](https://github.com/ogorod-com/ogostudio-site/issues/1)

[Start in the README](README.md). This guide covers the website and its deployment. The approved studio identity dates to November 5, 2026. The founder approved and locked the website design on December 26, 2026. Earlier versions of this guide are preserved in Git.

## Publishing boundary

- The configured address is `https://ogostudiogames.com/`. GitHub Pages publishes the repository root from `main`. Preserve `CNAME`, the HTTPS canonical links, production image URLs and the sitemap link in `robots.txt`.
- Use a separate worktree on a named task branch. Keep review evidence with the issue and PR. Confirm permission before a push, merge or publication. No change here reconfigures DNS, inbox forwarding, Steam or any other product.
- Only public, licensed media and copy belong in this repository. Keep working project files, private references, account settings, family details beyond the published story and QA captures out. Use the founder’s first name, Andrey.
- Preserve the previous website worktree, the first [GeoFlag site](https://geoflag-game.vercel.app/) and the separate games prototype. The root `style.css` belongs to the earlier surface. The redesigned pages use `assets/css/style.css`.

## Architecture and page map

HTML, CSS and browser APIs run directly from disk over HTTP. Every destination has its own document. Edit the documents directly and keep the shared navigation and footer equivalent on each one. Check relative links at every folder depth. The 404 page uses paths from the domain root so it also works for missing nested addresses.

| Entry point | Purpose |
| --- | --- |
| `index.html` | Switch games, wishlist or try a demo, follow a pane into town, play the flag challenge and meet the developer. |
| `floatline.html` | Workshop decisions, six annotated clips, founder story, trailers, Steam images and wishlist. |
| `geoflag.html` | Available modes, quiz, demo and purchase, trailers, Steam images and clearly marked work in progress. |
| `about.html` | First-person origin of the games and identity, plus optional playback of the approved studio intro. |
| `blog/index.html` | Dated links to published updates and the founder’s original article. |
| `blog/posts/2026-05-25-why-i-made-geoflag.html` | Preserve this journal URL and the date of the historical account. Use `blog/_template.md` for future writing. |
| `press.html` | Deep links to `#floatline`, `#geoflag` and `#studio`. Downloads remain plain links. |
| `support.html` | Product email links, Steam discussions, expandable FAQ and the existing Formspree form. |
| `privacy.html`, `eula.html`, `credits.html` | Keep these stable addresses. The EULA body came from the existing site. Review product, hosting and support disclosures when behavior changes. |
| `404.html` | Recovery links to the homepage and both titles. Excluded from indexing and the sitemap. |

### Visual and editorial system

Deep emerald `#08251E`, mint `#88F6C7`, supporting sage `#B7C59B` and the original modeled carrot/controller anchor the studio. Preserve the actual logo outlines and color ramps. Use game artwork for color within each scene. Keep dates, calls to action and the story in real text. Andrey speaks in first person. Show concrete situations, such as the van waiting for a pane, and keep jokes short. Use factual press copy, keep previews labelled and avoid unverified milestones or endorsements.

The web fonts are local WOFF2 files with their OFL notices. DM Sans carries the interface. Fraunces comes from the full variable family, with a Latin delivery subset retaining optical sizing and weight. JetBrains Mono is used for small technical labels. Keep the original licensed fonts in the studio library. Build the Fraunces web copy with FontTools by fixing SOFT to 0 and WONK to 1, retaining Latin letters, combining marks, punctuation and symbols. Expand the subset before adding languages.

## How the site behaves

- Without script, both games, native video controls, Steam links, press files, support form, FAQ and a static flag question remain available. Look for the `.enhanced` class in `assets/js/enhance.js` before adding controls that depend on script.
- Use real buttons, focus outlines, native `details` and `dialog`, a skip link, meaningful labels and a single primary heading per document. The viewer supports Escape, keyboard arrows, swipes and direct downloads. Closing it returns focus to the opener.
- The home carousel runs for 11.5 seconds per game and warms the second scene midway. Focus, pointer interaction, background tabs and dialogs suspend auto-advance. The motion control stores only the pause preference in this tab. Reduced motion and data saving start paused. The extra workshop movie is skipped for a reduced-motion preference, data saving, a 2G or 3G connection or a slow first image. A failed movie leaves the poster in place.
- Reels use muted local MP4s and play the selected item when in view. A manual chapter choice takes control of the sequence. The welcome has native controls and starts muted. Full trailers load only after a visitor chooses one. Keep important information out of sound alone.
- The quiz deals three flags at a time across four sets. Results stay in memory. No scores are submitted. A correct-answer animation, the character’s blink and the aircraft path use the same motion preference.
- External websites, including Steam and social destinations, use native links with `target="_blank"`, `rel="noopener noreferrer"` and a shared accessible description. Keep local navigation, downloads and email in their normal context. The landing and game heroes use the Steam developer page or app pages. Demo and purchase links use the store’s `#game_area_purchase` section. The base URL still works if Steam changes the fragment. Campaign values on selected links describe the site and placement only. No analytics script, social widget or third-party font loads with the page.
- The same form at `https://formspree.io/f/mzdybylw` receives email, game, subject and message only when submitted. Game selection supplies context. This site does not control backend routing. Failed submission retains the text and shows the appropriate mail link. Test using an intercepted local response. Sending a real message requires permission.

## Keeping facts current

1. Review both public app pages and the studio’s current contact and social records at each milestone and during the regular monthly review. Search the HTML for `TRUTH`, the app IDs, release labels, platform claims and email aliases. Check the site, journal, FAQ, credits, press files and metadata together.
2. [FloatLine](https://store.steampowered.com/app/5677540/) is in development for Windows, with May 2027 planned at review time. [GeoFlag](https://store.steampowered.com/app/4628800/) launched on Windows on July 13, 2026. The free demo is listed on the game’s Steam page. Check Steam before changing availability, feature or language claims. Keep in-development Atlas footage separate from available features.
3. The December review uses the current English US Steam promotion and game event. `season()` in `assets/js/enhance.js` shows the verified 30% GeoFlag offer from the review date until January 4, 2027 at 18:00 UTC. The Festive World treatment runs separately from December 15 until January 7 at 00:00 UTC, the end of January 6 at 7 p.m. Eastern. The site checks boundaries in open tabs, on return to the tab and on history restoration. Neither window repeats. Normal art and evergreen links are the HTML defaults. Reconfirm the offer before publication and remove or replace expired dates only after verification.
4. Use `info@ogostudiogames.com` for press and studio contact, `geoflag@ogostudiogames.com` and `floatline@ogostudiogames.com` for support. Match the footer, form fallback, structured data and all press facts. Check the Steam developer and group links, Instagram, X, TikTok and three YouTube destinations.
5. Keep the canonical link, Open Graph and large Twitter card fields, 1200 × 630 sharing image, page title, heading and description aligned. Maintain Organization, VideoGame and BlogPosting structured data. Set sitemap last-modified dates when the corresponding pages materially change.

## Artwork, film and media provenance

- The [inventory](assets/press/Media.json) records Steam sources, app and movie IDs, sizes, releases and hashes. Check each app’s public `appdetails` response and store media again before a refresh. Compare the actual screenshot content, filenames, order and IDs. Do not assume a matching count means an unchanged gallery.
- Retain the 19 FloatLine and 13 GeoFlag original Steam JPEGs in `assets/press/screenshots` with their original dimensions, including two 1920 × 1079 images. Keep 480, 960 and 1440 pixel WebP variants in `assets/screenshots` and update captions, alternative text and every gallery using them. Use high quality Lanczos scaling from the original. Small game-switcher images come from FloatLine screenshot 16 and GeoFlag screenshot 1.
- The 13 store loops are silent H.264 MP4 transcodes of Steam media, at original dimensions, using FFmpeg, yuv420p, CRF 19 and faststart. The three extra Map Game previews are silent 30 fps CRF 18 MP4s from the matching, published Segovia, Italy and Europe Steam news GIFs. Originals are in the game’s Steam news art collection. Keep those previews marked as development footage in press materials.
- The two 1080p FloatLine trailers are the studio’s own Steam delivery masters. GeoFlag uses the existing two 1080p Steam remuxes. Their Steam IDs and durations were rechecked. Preserve their edits, attribution and audio and keep music credits with the films. Web-only silent renders are separate from the store inventory.
- The studio master is `intro/Ready/Glow/Welcome glow.blend` in the logo library. Layouts and native PNGs live in `intro/Ready/Brand`. Use the existing `package-tools/build-brand-exports.py`, `build-logo-set.cjs` and `build-package.cjs` as appropriate. Review the diff following a brand sync, especially metadata, favicons and sharing images. Reuse the approved welcome playback and its settled poster. See [usage notes](assets/press/Usage.md).
- GeoFlag uses the Modern Clay library logo, Atlas, Atlantic globe, plane, cloud, Eiffel Tower and Sydney Opera House from its own Steam capsule sources. Its seasonal art is the released Festive World Atlas. The blink layer comes from the matching game rig. Keep equal canvas dimensions for face and expression. [Flag icons](assets/art/flags/LICENSE.txt) and [social icons](assets/art/simple-icons.txt) include their license notices.
- FloatLine uses the library logo and main capsule from the selected Steam artwork. The separate background is rendered directly from the Pocket pin scene. The master stays in the art library. The source of the website-only motion is included below so it can be reproduced without keeping a duplicate Blender project.

## Review checks

- Serve locally and inspect both game choices on phones, portrait tablets, desktop and ultrawide displays. Check names, cropped faces, the duck pin, menu, sale labels, visible focus, actual click targets, full-screen playback, the no-script fallback and reduced motion. Include ongoing tabs across promotion boundaries.
- Check all text and media paths including case and fragments, JSON-LD, icon sizes, SVG parsing, aliases, sitemap, MP4 decode, checksums and downloads. Inspect the galleries with keyboard and touch, all four quiz sets and mocked support success and failure. Check the EULA against the prior text and review any privacy changes.
- Keep first-load landing traffic under 800 KB, aiming for 400 KB before video. Check a cold slow-4G profile. Target LCP below 2.5 s, CLS below 0.1 and INP below 200 ms. Keep initial HTML, styles, fonts, posters and optional JavaScript separate from deferred movies in transfer reports. Aim for under 2 MB of static landing images and core files and under 15 KB of compressed JavaScript. Verify actual deployed headers, redirects and field performance following any separately approved launch.
- Use local temporary storage for rendered frames, browser fixtures and screenshots. Preserve licensed source assets and existing historical material. Never treat a review capture as a new approved master.

## Recreating the FloatLine website greeting

The following small Blender recipe is the editable motion source. It sets the camera, character pose, eye expression and reflected furnace light in memory. Use the matching `14 Pocket pin.blend` scene from the selected FloatLine artwork, including its original meshes, rig and compositor. Check the face topology before reusing it on any other version. Save the code block as `greeting.py` in a fresh system temporary directory. From that directory, run Blender 5.2 in background mode with the source file and the script. Do not save over the artwork.

The original still uses the same Glare-to-output connection, height 528 and the unchanged starting camera. Render it from a fresh scene at 300%, Cycles 768 samples, adaptive threshold 0.005, without denoising. Generate 1280, 1920 and 2760 pixel wide WebP and AVIF sources. Keep the library logo in the page as a separate image. The inspector button position in the JavaScript uses 2006, 887 on the 2760 × 1584 reference.

The ten-second web animation uses the original studio character, rendered at 24 fps with Cycles, OptiX and Open Image Denoise. It has no soundtrack. The code was written with AI assistance. This is a separate illustration for the website, so it is never offered as gameplay or a Steam trailer.

<details>
<summary>Blender motion source</summary>

```python
import bpy, os, math
from pathlib import Path
from mathutils import Matrix, Vector
# Run from an empty temporary directory with the source .blend already open.
s=bpy.context.scene
tree=s.compositing_node_group
tree.links.new(tree.nodes['Glare'].outputs['Image'],tree.nodes['Group Output'].inputs['Image'])
s.render.resolution_y=528
s.render.resolution_percentage=200
s.cycles.samples=32
s.cycles.denoising_use_gpu=True
s.cycles.use_adaptive_sampling=False
s.cycles.use_denoising=True
s.cycles.denoiser='OPENIMAGEDENOISE'
p=bpy.context.preferences.addons['cycles'].preferences
p.compute_device_type='OPTIX'
p.get_devices()
for d in p.devices:d.use=d.type=='OPTIX'
s.cycles.device='GPU'
s.render.use_persistent_data=True
s.render.image_settings.file_format='PNG'
s.render.image_settings.color_mode='RGB'
s.render.image_settings.color_depth='8'
s.render.image_settings.compression=12
cam=s.camera
start=cam.matrix_world.copy()
pivot=bpy.data.objects['Pin | TabletopStatic'].matrix_world.translation.copy()
axisX=start.to_quaternion() @ Vector((1,0,0))
axisY=start.to_quaternion() @ Vector((0,1,0))
lights=[(obj.data, obj.data.energy) for obj in s.objects if obj.type=='LIGHT' and obj.name in ['Warm key from the chamber','Low amber from the rollers','Heat on the infeed | lip','Tempering | direct glow on glove','Tempering | warm edge','Grazing warmth on the glass','Amber | line of heat','Contact | reflected firelight','Tempering | aperture','Tempering | aperture.001']]
rig=bpy.data.objects['Skeleton']
neck,head=(rig.pose.bones[name] for name in ('Neck','Head'))
base_neck,base_head=(rig.matrix_world @ bone.matrix for bone in (neck,head))
face=bpy.data.objects['Face_01']
smile=bpy.data.objects['Beard_01'].data.shape_keys.key_blocks
keys=face.data.shape_keys.key_blocks
blink=face.shape_key_add(name='Blink',from_mix=False)
for i in range(134,248):
    src=keys[0].data[i].co
    blink.data[i].co.z-=.88*(src.z-1.6676)
def turn(p, yaw, pitch, roll, fraction):
    rot=Matrix.Rotation(math.radians(yaw*fraction),4,'Z')@Matrix.Rotation(math.radians(pitch*fraction),4,'Y')@Matrix.Rotation(math.radians(roll*fraction),4,'X')
    return Matrix.Translation(p)@rot@Matrix.Translation(-p)
def smooth(t,lo,hi):
    x=max(0,min(1,(t-lo)/(hi-lo)))
    return x*x*x*(10+x*(-15+6*x))
def bell(t,lo,hi):
    return smooth(t,lo,(lo+hi)/2)*(1-smooth(t,(lo+hi)/2,hi))
def pose(t):
    greet=smooth(t,2.18,3.18)*(1-smooth(t,5.45,6.49))
    nod=bell(t,3.8,4.57)
    yaw=greet*26.8-4.8*bell(t,0.01,2.65)+2.4*bell(t,6.2,9.89)
    pitch=24.8*greet-6.1*nod+1.4*bell(t,3.23,3.86)+1.1*math.sin(t*math.tau/5)
    roll=-3.2*greet+.6*math.sin(t*math.tau/10)
    parent=turn(base_neck.translation,yaw,pitch,roll,.36)
    rig_inv=rig.matrix_world.inverted()
    neck.matrix=rig_inv@parent@base_neck
    bpy.context.view_layer.update()
    head.matrix=rig_inv@parent@turn(base_head.translation,yaw,pitch,roll,.64)@base_head
    keys['Down the roller line'].value=1-greet
    keys['Concentration'].value=1-.3*greet
    keys['Settle the smile'].value=smile['Relax the corners'].value=.432*(1-.62*greet)
    blink.value=max(bell(t,k,k+.235) for k in (2.18,4.07,5.69,8.66))
total=240
Path("newpose").mkdir(exist_ok=True)
for f in range(total):
    output=os.path.abspath("newpose/%03d.png"%f)
    if os.path.exists(output):
        continue
    pose(f/24)
    t=f*math.tau/total
    a=(1-math.cos(t))*.5
    b=math.sin(t)
    m=Matrix.Rotation(math.radians(6.2*a),4,axisY)@Matrix.Rotation(math.radians(1.05*b-.3*a),4,axisX)
    mat=Matrix.Translation(pivot)@m@Matrix.Translation(-pivot)@start
    mat.translation=mat.translation.lerp(pivot,.052*a)
    cam.matrix_world=mat
    cam.data.dof.focus_distance=1.976992*(1-.052*a)
    for light,base in lights:
        light.energy=base*(1+0.115*math.sin(3*t)+.04*math.sin(7*t)+.08*a)
    bpy.context.view_layer.update()
    s.render.filepath=output
    bpy.ops.render.render(write_still=True)
```

</details>

Encode both responsive versions from the same frames with FFmpeg. In a clean temporary directory the command pattern is

```sh
ffmpeg -framerate 24 -i "newpose/%03d.png" -frames:v 240 -vf "scale=1840:1056:flags=lanczos:out_color_matrix=bt709,format=yuv420p" -an -c:v libx264 -preset slower -crf 26 -g 240 -bf 5 -threads 10 -movflags +faststart -colorspace bt709 -color_trc bt709 -color_primaries bt709 workshop.mp4
```

Use 1150 × 660 at CRF 25 for `workshop-mobile.mp4`. Decode both files fully and inspect the first and last frames, the highest helmet position and the pin before replacing the two delivery copies in `assets/art`. Keep the recipe and original scene when clearing temporary frames.
