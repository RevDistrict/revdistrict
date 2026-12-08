# RevDistrict CMS test handoff

The CMS branch adds editing for existing website content while retaining the Next.js layouts, animations, inventory importer and inquiry delivery. The Studio is a separate application; its dependencies are not bundled into the visitor website.

## Test environments

- Branch: `feat/sanity-editor-preview`, based on `7eb3180` (the updated plain-text sales email delivery).
- Sanity Studio: https://revdistrict-preview-3z2b0jk1.sanity.studio/
- Personal website preview: https://revdistrict-cms-preview-6v12dmncu-xian89.vercel.app (Vercel authentication required).
- Sanity project: `3z2b0jk1`, **private** dataset `preview`, in Fruitstand Studios. Sign in as `xian@fruitstandstudios.com`.
- Personal Vercel test project: `xian89/revdistrict-cms-preview`. Run `node scripts/prepare-cms-preview.mjs`, then deploy from `.cache/personal-preview` with `vercel deploy --project revdistrict-cms-preview --scope xian89 --environment preview --yes`. The explicit environment flag matters: Vercel may default a new project’s first deployment to production. Do not use `--prod`.
- The dealership's `rev-district` Vercel team, production domain, inventory database and production environment settings were not changed.

The isolated personal preview uses `RD_CMS_DEMO=true`: inventory is the existing review fixture, every lead POST is rejected without sending, and the credit application/link is replaced with a test notice. A visible banner identifies the test site. Demo mode cannot activate when `VERCEL_ENV=production`. The separate preview deployment config omits cron jobs and production migrations. Do not connect the personal preview project to production credentials.

## Editing

Open **Pages** for page copy or **Shared sections & settings** for the homepage hero, navigation, header, footer, films, contact details, form labels, filters, galleries and calculator copy. The document tabs separate text, media, links, accessibility and SEO. Existing content is prefilled. Edit a field and click **Publish**. The website reads only published content; allow about one minute and a refresh for cache revalidation. An already open page may need a reload.

All authored page copy and existing image/video/link slots are editable, including privacy/terms pages and vehicle-detail page labels. SEO defaults and the favicon are editable. This is a fixed-layout content editor: adding/removing/reordering page sections, changing fonts/animations, database vehicle facts, form validation rules, calculator logic, server delivery responses, integration destinations and the external credit provider's form remain code/provider responsibilities. Website contact information is separate from lead delivery recipients.

Image uploads accept JPEG, PNG and WebP up to 10 MB; the website requests resized, compressed CDN variants. Videos accept MP4 up to 80 MB; use an appropriately compressed source because videos are not transcoded by this integration. Original local asset paths remain usable. Use the separate alt-text fields for meaningful image descriptions. Keep template placeholders such as `{0}` or `%s` intact. Publishing validation rejects missing placeholders and unsafe links.

## Preview configuration

The website needs `SANITY_PROJECT_ID`, `SANITY_DATASET`, and `SANITY_API_READ_TOKEN` **server-side**. The token is viewer-only, scoped to this test project, and expires on March 7, 2027. Never expose it through a `NEXT_PUBLIC_` variable or copy it into source. The existing token is saved in the gitignored local `.env.local` and the personal Vercel project's Preview secret settings.

The Studio uses `studio/.env.local` with `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`, and `SANITY_STUDIO_HOST`. Those IDs are public configuration; Studio login enforces editing permissions. No API write token is shipped in Studio.

```sh
npm ci
npm ci --prefix studio
npm run dev --prefix studio
npm run seed --prefix studio
npm run validate --prefix studio
npm run deploy --prefix studio -- --yes
```

Seeding is restricted to the `preview` dataset and creates missing documents/fields without overwriting edits. `src/content/catalog.json` defines the editor fields and their stable keys; each page/component uses the same keys with its original text as fallback. New editable content must be added to both the catalog and its rendering call. Keep IDs stable after editing begins.

The server makes one memoized, bounded content query per render, cached for 60 seconds. Only changed fields needed by interactive components are serialized to the browser. Unconfigured, invalid or unavailable CMS content falls back to the built-in website content. No private customer data belongs in this CMS.

## Verification

- Website production build, TypeScript and lint passed.
- All 26 unit tests passed, including content validation/interpolation and compact demo inventory payload tests.
- Sanity schema validated with zero errors/warnings; Studio build and deployment passed.
- Browser regression suite: 23/24 passed, including automated accessibility. The remaining test expects a vehicle-page financing button removed before this branch. The same failure was reproduced on unchanged `7eb3180`.
- Inquiry integration suite passed all six intents using its fake email API and disposable local Postgres; no live dealership leads were sent.
- Signed into the deployed Studio, edited/published the homepage label, confirmed it on the website, then restored it.
- Real uploaded image plus server-rendered text test passed through the private Sanity API and CDN. Both original fields were restored. The test upload remains in the preview asset library.
- No CMS read-token matches found in `.next/static` browser assets.
- Local warm median response samples: homepage 10.1 ms vs 9.6 ms baseline; financing 2.6 ms vs 1.1 ms; contact 1.3 ms vs 0.8 ms. These are local response measurements, not production Core Web Vitals. Homepage HTML increased about 0.4 KB in that sample.
- Dependency audits contain no high/critical advisories after compatible transitive security fixes. Moderate advisories remain.

`npm run test:publish --prefix studio` repeats the real text/image test against the local test website at port 3149. It is restricted to the designated preview project/dataset, uses revision guards, and restores the edited fields. It requires authenticated Sanity CLI access and the local website running.

## Josh's review and eventual rollout

### Connect the dealership's branch preview

1. Review `feat/sanity-editor-preview` against the latest `main`; keep the pull request in draft until the dealership preview is verified.
2. In the dealership's existing Vercel project, add `SANITY_PROJECT_ID=3z2b0jk1`, `SANITY_DATASET=preview`, and the viewer-only `SANITY_API_READ_TOKEN` to the **Preview** environment, scoped to this test branch. Obtain the token through an approved private channel; it is not in the repository. Do not change Production variables at this step.
3. For an isolated content review, also set branch-preview `RD_CMS_DEMO=true` and `SITE_INDEXABLE=false`, and use `vercel.cms-preview.json` as the review deployment configuration. The isolated personal preview already uses this configuration and needs no database or delivery credentials. The existing default build script already limits database migrations and required integration-variable checks to Production. Keep test services separate from production credentials.
4. Verify homepage text, a server-rendered page, an uploaded image, navigation, SEO, and mobile layouts. Publish and restore a temporary test edit. Test real inventory and inquiry delivery separately against agreed test services before rollout; the demo intentionally disables them.

### Client access and production content

Obtain the client's designated owner and editor work email addresses. Invite individual accounts; do not create a shared password. A client-owned Sanity organization should hold ownership/billing, with agency access retained as agreed. Project transfer requires the appropriate roles in both organizations. Editor role availability and seats depend on the chosen plan.

Create and seed an approved production dataset separately from `preview`. The current seed and verification scripts deliberately refuse production; a reviewed production content migration is still required. Configure a separate production Studio deployment to target that dataset, and a viewer-only server token for the production website. Do not repoint the test Studio or its dataset at live content. Confirm that client editors can publish to the intended production dataset before release.

Review the branch and isolated preview first. Do not merge or change production automatically. If approved, configure a separately agreed production dataset and server-side reader on the dealership's Vercel project, seed the content, invite dealership editors with appropriate access, verify publication/rollback and media performance on the dealership's preview, then have Josh release it. Do not point production at the experimental dataset while people are testing edits.

Production remains unchanged when the optional CMS variables are absent. Rollback is a previous website deployment or removal of the CMS variables; original website content remains in source.
