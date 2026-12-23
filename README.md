# thomassimko.com

Personal website for Thomas Simko. Next.js with a fully static export —
`next build` writes plain HTML/CSS/JS to `out/`, which is synced to S3.

## Develop

```bash
npm install
npm run dev
```

## Verify

```bash
npm run lint
npm run build-types
npm run build-prod   # static export to out/
```

## Resume

`public/assets/Resume.pdf` is generated from `resume/resume.html`.
Print that file to PDF (Letter, default margins) — it is tuned to fit
one page. Regenerate and replace the PDF whenever the HTML changes.

## Deploy

```bash
npm run deploy
```

This builds, then syncs `out/` to `s3://thomassimko.com` with cache
headers: hashed assets under `_next/static/` are immutable, everything
else is `no-cache` so HTML never points at deleted chunks. Set
`CLOUDFRONT_DISTRIBUTION_ID` to also invalidate the distribution after
the sync. The script refuses to deploy a dirty working tree unless
`ALLOW_DIRTY=1` is set.
