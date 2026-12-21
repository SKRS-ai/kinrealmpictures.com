# Kin Realm Pictures — kinrealmpictures.com

Ledger of Visions: Movie Treatments Archive Vol 1. Book-like sequential archive, one treatment per chapter page (`[number]-[title].html`, chapters 01-18), presented by Solomon Kin Records Media Group.

## Structure
- `index.html` — ledger cover, sign-in/join UI (front-end only), table of contents
- `01-deadhead.html` … `18-hell-for-leather.html` — poster above video placeholder, treatment text below, comment area (registration required), prev/next navigation
- `under-development.html` — horizon page
- `styles.css` — shared responsive/accessible styling

## Deployment
Static site: deploy the folder to Vercel (import repo or drag-and-drop), add `kinrealmpictures.com` + `www`, set IONOS DNS (A @ / CNAME www per Vercel), verify HTTPS and canonical redirect.

## Backend remaining
- Auth database (email + first name required, last name optional) and session handling
- OAuth/social connect (Google/Apple/Facebook)
- Comments storage/moderation tied to registration
- Full treatment manuscripts, official poster art, and trailer/reel video per chapter
- Production-inquiry workflow / treatment licensing if the archive opens as a marketplace
