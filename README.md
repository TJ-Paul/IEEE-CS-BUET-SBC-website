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
| `src/content/site.ts` | Email, address, social links, IEEE links, branch awards |
| `src/content/team.ts` | Committee and members |
| `src/content/events.ts` | Events |

Anything marked `PLACEHOLDER` still needs real information. The "Draft site" line is in `src/components/SiteFooter.tsx`.

To add a photo, put a square image in `public/team/` and set `photo: "/team/file.jpg"` on that person.

The contact forms open the visitor's email app. They do not store anything yet.

## Design

Colours come from the IEEE Color Guide and live at the top of `src/app/globals.css` and in `src/components/paper.ts`.

The IEEE Master Brand in `public/brand/` belongs to IEEE and is used under its
[brand guidelines](https://brand-experience.ieee.org/guidelines/master-brand-and-logos/). Do not alter it.
