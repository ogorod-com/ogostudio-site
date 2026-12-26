# Ogo Studio website

The founder approved and locked the two-game design for [ogostudiogames.com](https://ogostudiogames.com/) on December 26, 2026. The homepage, both game pages and the press kit use this design. See [issue 1](https://github.com/ogorod-com/ogostudio-site/issues/1) for scope.

## Open the local preview

The review server listens on the loopback interface. To start a new session, run the following in the root of this checkout.

```sh
python -m http.server 8781 --bind 127.0.0.1
```

The existing studio `package-tools/serve-package.cjs` also accepts `--site` with this checkout’s path and `--port 8781`. Run only one server on this port. Use HTTP so root-relative error-page links, fonts and media behave as they will on the domain.

- [Home](http://127.0.0.1:8781/) opens on FloatLine. Choose GeoFlag with the game switcher or swipe. The motion button pauses animation and auto-advance for the tab.
- [FloatLine](http://127.0.0.1:8781/floatline.html) follows a sheet from the workshop to the skyline. The small duck on the coveralls has a job.
- [GeoFlag](http://127.0.0.1:8781/geoflag.html) has gameplay clips, [a playable flag challenge](http://127.0.0.1:8781/geoflag.html#challenge) and a [separate development preview](http://127.0.0.1:8781/geoflag.html#development).
- [Studio](http://127.0.0.1:8781/about.html), [journal](http://127.0.0.1:8781/blog/), [press](http://127.0.0.1:8781/press.html) and [support](http://127.0.0.1:8781/support.html) give players and creators direct ways to follow, download or reach Andrey.
- [Privacy](http://127.0.0.1:8781/privacy.html), [EULA](http://127.0.0.1:8781/eula.html), [credits](http://127.0.0.1:8781/credits.html) and [404](http://127.0.0.1:8781/404.html) retain their public paths.

## Edit and maintain

Edit the HTML directly. No bundler, framework, remote embed or build step is required. Keep header and footer changes consistent in all twelve HTML files. [Architecture and maintenance](WEBSITE-ARCHITECTURE.md) covers the media pipeline, timed promotions, motion sources, QA and release checks.

| Find | Source |
| --- | --- |
| Layout, palette and motion | [Stylesheet](assets/css/style.css) and [progressive enhancements](assets/js/enhance.js) |
| Steam images, videos and original file records | [Media inventory](assets/press/Media.json), [originals](assets/press/screenshots/), [responsive copies](assets/screenshots/) and [clips](assets/media/) |
| Game facts | [FloatLine](assets/press/FloatLine.txt) and [GeoFlag](assets/press/GeoFlag.txt) |
| Studio facts and approved marks | [Ogo Studio](assets/press/Ogo%20Studio.txt), [usage notes](assets/press/Usage.md) and [identity exports](assets/logo/) |
| Journal | [Index](blog/index.html), [May 2026 entry](blog/posts/2026-05-25-why-i-made-geoflag.html) and [writing template](blog/_template.md) |
| Search, sharing and domain | [CNAME](CNAME), [sitemap](sitemap.xml), [robots](robots.txt), [icons](site.webmanifest) and [social images](assets/og/) |

Public Steam media was checked on December 26, 2026. The two store pages supplied 32 screenshots, 13 silent clips and four trailer listings. Three additional GeoFlag development GIFs appear as silent MP4s. The new workshop greeting is website artwork, separate from gameplay. Use the original app pages and studio records before updating dates, languages or status.

## Local verification on December 26

The approved version was exercised locally in Chrome, Edge, Firefox and Playwright WebKit. Desktop and phone checks covered navigation, switching games, the gallery, the challenge and support. The layout matrix covered 252 cases, including no-script rendering. The hero’s interactive targets were checked across 22 viewport sizes. Eighteen date scenarios covered the promotion and event, including tabs left open across the end times.

All 32 original JPEGs and 13 silent store sources matched the current Steam files by SHA-256. The listed movie IDs and running times were checked separately against Steam. The 16 short press downloads matched their local MP4 hashes. All four full-length trailers played. The workshop loops contain 240 silent frames each, with a 10-second runtime. The checks also exercised blocked video, reduced motion, keyboard focus, form validation, failure recovery and fullscreen playback.

Axe reported no violations across 24 initial page views and 20 expanded or interactive states. These are automated checks. Physical device testing, legal review and live email delivery were outside this review. The form tests intercepted both failure and success responses, so no message was sent.

## Review and publication

The founder approved the December 26 release and removal of twelve legacy GeoFlag WebP exports. The six matching JPEG originals, all current Steam media, editable sources, licenses and earlier worktree were retained. Steam, social profiles and other external websites open in a separate tab. Internal navigation, local media, downloads and email keep their usual behavior. The [first GeoFlag site](https://geoflag-game.vercel.app/) and Git history remain separate historical references.

GitHub Pages serves the repository root on `main`. A push to that branch can publish immediately. Keep work on an isolated branch and link the named issue and review evidence in the pull request. Get separate authorization for future publications, DNS changes or email routing changes.
