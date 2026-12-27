# clean·cut — Salon Concept Demo by Nexivid
Live preview: https://salon-demo-nexivid.vercel.app (noindex). GitHub: nexivid-official/salon-demo — push to main auto-deploys on Vercel.
Run locally: `python3 -m http.server 8931` then open http://localhost:8931
Demo prices/names/reviews are placeholders — replace with real data before showing client.
Frames: transparent cutouts (ISNet background removal, watermark sparkle removed), height/center/bottom aligned.
Counts: chair 35, scissors 23, clipper 22, razor 22, dryer 12, comb 12.
Hero chair pinned center scroll-rotate; services pinned center stage (scissors→clipper→razor).
GitHub snapshot push is text-only: frames ship as base64 in assets-bundle/, scripts/build.mjs unpacks into dist/ on Vercel. Run `node scripts/pack-assets.mjs` after changing assets/.
