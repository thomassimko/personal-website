# thomassimko.com

Personal website for Thomas Simko. Next.js with a fully static export —
`next build` writes plain HTML/CSS/JS to `out/`, hosted free on
Cloudflare Pages.

## Develop

```bash
npm install
npm run dev
```

## Verify

```bash
npm run lint
npm run build-types
npm run build        # static export to out/
```

CI runs the same three checks on every push and pull request.

## Content

Page copy lives in `src/content/siteContent.ts`; experience roles live
in `src/content/roles.json`, shared with the resume so the two cannot
drift. Identity details (name, email, profile URLs) live in
`src/utils/AppConfig.ts`.

## Resume

`resume/resume.html` is generated — do not edit it directly:

```bash
npm run build-resume   # renders resume.html from roles.json
```

Then print `resume/resume.html` to PDF (Letter, default margins; it is
tuned to fit one page) and replace `public/assets/Resume.pdf`.

## Deploy

Cloudflare Pages is connected to this repository. Pushing to the
production branch deploys automatically; other branches get preview
deployments. Pages settings: build command `npm run build`, output
directory `out`. There is no manual deploy step and no hosting bill.
