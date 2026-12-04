# Baseline metrics ("before")

State of the project **before** any change of the refactor + i18n, taken for the case study.
The final ticket repeats exactly the same method to get the "after" figures.

- **Measured commit:** the last commit before the refactor, with no local changes.
- **Date:** 2026-11-23
- **Environment:** Windows 11, Node 24.22.1, npm 11.19.1, Vite 7.3.x.

## Results

### Build (`npm run build`)

| Asset | Raw | Gzip |
| --- | ---: | ---: |
| JS (`assets/index-*.js`) | 227.82 kB | 79.29 kB |
| CSS (`assets/index-*.css`) | 524.54 kB | 69.71 kB |
| `index.html` | 0.48 kB | 0.30 kB |

| Weight | Bytes | Approx. |
| --- | ---: | ---: |
| `dist/` total | 56 208 631 | 53.6 MiB |
| Media in `dist/assets` (jpg, png, webm, svg, otf) | 55 442 006 | 52.9 MiB |
| — of which images + video (jpg, png, webm) | 55 402 694 | 52.8 MiB |

Heaviest media in `dist/assets`: `aboutus.webm` 28.0 MB, `aspira.webm` 7.0 MB, `construye.webm` 6.8 MB,
`logra.webm` 5.6 MB, `videoposter.png` 3.1 MB, `rappel.jpg` 2.4 MB.

### Repo

| Metric | Value |
| --- | ---: |
| Production dependencies (`dependencies` in `package.json`) | 9 |
| Weight of `src/assets` | 75 176 418 bytes (71.7 MiB) |

The 9 dependencies: `@coreui/coreui`, `@coreui/icons`, `@coreui/icons-vue`, `@coreui/vue`, `bootstrap`,
`sass`, `sass-loader`, `vue`, `vue-router`.

### Lighthouse mobile

URL: `http://localhost:4173/oasis-climb-ui/` (served with `npm run preview`). Lighthouse 12.8.2, default mobile profile
(Moto G Power emulation, simulated slow 4G throttling), headless Microsoft Edge 158 (Chrome is not installed in the
environment; Edge is Chromium and chrome-launcher uses it through `CHROME_PATH`).

| Category | Score |
| --- | ---: |
| Performance | 92 |
| Accessibility | 81 |
| Best Practices | 100 |
| SEO | 82 |

Performance metrics: FCP 2.3 s · LCP 2.8 s · TBT 90 ms · CLS 0 · Speed Index 2.9 s ·
total transferred weight 14 907 KiB.

> Note: a single local run; Lighthouse varies a few points between runs. To compare, repeat on the same
> machine and, if needed, take the median of 3 runs.

## After

Same method as below, on commit `0092911` (branch `ticket/final-metrics-case-study`, no local changes), on 2026-11-24, same machine
(Windows 11, Node 24.22.1) and the same Lighthouse 12.8.2 with headless Edge against `npm run preview`.

| Metric | Before (`4dd4a19`) | After (`0092911`) | Change |
| --- | ---: | ---: | ---: |
| JS gzip (`assets/index-*.js`) | 79.29 kB (raw 227.82 kB) | 116.07 kB (raw 342.66 kB) | +46 % |
| CSS gzip (`assets/index-*.css`) | 69.71 kB (raw 524.54 kB) | 6.30 kB (raw 31.04 kB) | -91 % |
| `index.html` gzip | 0.30 kB | 0.40 kB | |
| `dist/` total | 56 208 631 B (53.6 MiB) | 14 327 808 B (13.7 MiB) | -75 % |
| Media in `dist/assets` (jpg, png, webp, webm, svg, otf, woff2) | 55 442 006 B | 13 939 654 B | -75 % |
| — images + video (jpg, png, webp, webm) | 55 402 694 B | 13 865 746 B | -75 % |
| Production dependencies | 9 | 5 | -4 |
| Weight of `src/assets` | 75 176 418 B (71.7 MiB) | 13 897 500 B (13.3 MiB) | -82 % |
| Tests | 0 | 117 | |

The 5 dependencies: `@fontsource-variable/outfit`, `reka-ui`, `vue`, `vue-i18n`, `vue-router`.

### Lighthouse mobile (after)

| Category | Before | After |
| --- | ---: | ---: |
| Performance | 92 | 86 |
| Accessibility | 81 | 100 |
| Best Practices | 100 | 100 |
| SEO | 82 | 100 |

Performance metrics: FCP 2.3 s (before 2.3 s) · LCP 3.5 s (2.8 s) · TBT 130 ms (90 ms) · CLS 0 (0) · Speed Index 3.0 s (2.9 s) ·
total transferred weight 4 895 KiB (14 907 KiB).

Performance was measured in 3 runs: 86, 86 and 83 (median 86; LCP 3.5-3.6 s, TBT 130-190 ms). The baseline was a single run.
Performance drops because the JS grew (vue-i18n and Reka UI) and the LCP (the hero video) arrives a bit later; the other three categories go up or stay the same.

## Media

Weight (bytes) of each file in `src/assets` before and after optimising. The originals are no longer in the repo.

| File | Before | After | Notes |
| --- | ---: | ---: | --- |
| `aspira.webm` | 7 049 317 | 2 803 479 | VP8 1080p -> VP9 **720p**, crf 35, no audio |
| `construye.webm` | 6 814 732 | 1 611 533 | VP8 -> VP9 1080p, crf 34, no audio |
| `logra.webm` | 5 551 473 | 976 863 | VP8 -> VP9 1080p, crf 34, audio removed |
| `aboutus.webm` | 28 010 618 | 7 794 017 | VP8 -> VP9 1080p, crf 38, Opus audio 64 kbps |
| `rappel.jpg` -> `rappel.webp` | 2 372 247 | 184 662 | 1920x1280 (the source was 6720x4480) |
| `snowmountain.jpg` -> `.webp` | 277 644 | 96 532 | 1280x853 |
| `videoposter.png` -> `.webp` | 3 141 757 | 128 484 | 1280x720 |
| `thumbnails/climbing-2609319` | 824 559 | 86 666 | 800x439 |
| `thumbnails/free-climbing-4196577` | 672 667 | 93 508 | 800x551 |
| `thumbnails/mountain-climbing-1840220` | 127 642 | 58 494 | 800x533 |
| `thumbnails/mountaineer-396533` | 47 839 | 10 282 | 800x480 |
| `thumbnails/snow-8033482` | 403 960 | 21 226 | 800x534 |
| `thumbnails/mountain-8488489.jpg` | 108 239 | (removed) | not used anywhere |
| **Total** | **55 402 694** | **13 865 746** | -75 % |

- All videos keep their duration and 25 fps, in `yuv420p` and with `<source type="video/webm">`.
- `aspira.webm` does not fit in 3 MB at 1080p with crf <= 38 (4.4 MB), so it goes down to 720p (crf 35); `construye` and `logra` fit at 1080p with crf 34.
- `aboutus.webm` at crf 34-36 weighs 8.4-9.4 MB (no audio), hence crf 38.
- Exact commands: `scripts/encode-videos.sh <folder-with-originals>` (ffmpeg, two-pass VP9) and `node scripts/optimize-images.mjs <folder-with-originals>` (`sharp`, WebP quality 80, thumbnails <= 800 px and headers <= 1920 px).
- Images have `width`/`height`; those below the fold (news, the "About us" cover, the form header) have `loading="lazy"` and `decoding="async"`.

## Method (repeat identically in the final ticket)

Everything from the repo root, in Git Bash, with a clean working tree on the commit to measure.

```bash
git rev-parse --short HEAD          # measured commit
git status --short                  # must print nothing

# 1. Build
npm ci
npm run build                       # note the raw/gzip of index-*.js and index-*.css that Vite prints

# 2. Weights
du -sb dist                         # dist/ total
cd dist/assets && find . -type f \( -name '*.jpg' -o -name '*.png' -o -name '*.webm' -o -name '*.webp' \
  -o -name '*.mp4' -o -name '*.avif' -o -name '*.svg' -o -name '*.otf' -o -name '*.woff*' \) -printf '%s\n' \
  | awk '{s+=$1} END{print s}'      # media in dist/assets
cd ../..
du -sb src/assets                   # weight of src/assets

# 3. Production dependencies
node -e "console.log(Object.keys(require('./package.json').dependencies).length)"

# 4. Lighthouse mobile (in another terminal: npm run preview)
export CHROME_PATH="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"   # only if Chrome is not installed
npx -y lighthouse@12.8.2 http://localhost:4173/oasis-climb-ui/ \
  --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo \
  --output=json --output-path=./lh.json --chrome-flags="--headless=new" --quiet
node -e "const r=require('./lh.json');for(const[k,v] of Object.entries(r.categories))console.log(k,Math.round(v.score*100))"
```

`lh.json` and `dist/` are not versioned; delete `lh.json` when done.
