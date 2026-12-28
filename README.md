# IEEE CS BUET website

Website of the IEEE Computer Society BUET Student Branch Chapter. Built with Next.js and TypeScript.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` makes a production build and `npm run typecheck` checks types.

## Edit the content

| File | What it holds |
|---|---|
| `src/content/site.ts` | Email, address, social links, IEEE links, awards, partners |
| `src/content/team.ts` | Committee and members |
| `src/content/events.ts` | Events |

Names, events and awards come from the chapter's Facebook page. An event dated today or later appears as upcoming; this is
worked out when the site is built, so publish again after an event. The "Draft for internal review" line is in `src/components/SiteFooter.tsx`.

To add a photo, put a 4:5 portrait image in `public/team/` and set `photo: "/team/file.jpg"` on that person.

Dates in the history section are in `src/content/history.ts`, with their sources. The campus photos in `public/photos/` come from
Wikimedia Commons; their licences require the credits shown in the footer, so remove a credit only when you replace its photo.

The hero lights up real window positions measured from the photo (`src/content/lights.ts`). To change the words, edit `WORDS` in
`src/components/LitBuilding.tsx`; use up to four letters from I, E, C, S, B, U, T, or draw new letters in `lights.ts`.

The contact form opens the visitor's email app. It does not store anything yet.

## Demo on GitHub Pages

Every push to `main` publishes a demo through `.github/workflows/pages.yml`. In the repository, set
**Settings > Pages > Source** to **GitHub Actions** once. The demo asks search engines not to list it.

For files in `public/`, wrap the path in `asset()` from `src/content/asset.ts` so it works in the demo's subfolder.

## Design

Colours come from the IEEE Color Guide and live at the top of `src/app/globals.css`.

The IEEE Master Brand in `public/brand/` belongs to IEEE and is used under its
[brand guidelines](https://brand-experience.ieee.org/guidelines/master-brand-and-logos/). Do not alter it.
