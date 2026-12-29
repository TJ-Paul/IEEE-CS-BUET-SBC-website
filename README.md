# IEEE Computer Society BUET Student Branch Chapter

The chapter's website, built with Next.js and TypeScript.

**[View the live site](https://tj-paul.github.io/IEEE-CS-BUET-SBC-website/)**

[![Home page: the ECE Building at dusk, its windows spelling IEEE](.github/preview.jpg)](https://tj-paul.github.io/IEEE-CS-BUET-SBC-website/)

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev
```

## Edit it

Change these files here on GitHub or on your computer. Every push to `main` updates the live site, and it also refreshes itself each night so finished events move to past events.

| To change | Open |
|---|---|
| Events | `content/events.json` |
| Committee, with LinkedIn and GitHub links | `content/people.json` |
| Applications open or closed, member stories | `content/chapter.json` |
| Contact details and awards | `src/content/site.ts` |
| Words in English and Bangla | `src/content/words.ts` |
| History | `src/content/history.ts` |

**An upcoming event** needs `slug`, `title`, `type`, `date` and `summary`. Add `"registration": { "open": true }` for a form on the site, or `{ "open": true, "link": "https://…" }` for a Google Form.

**Photos** go in `public/photos/events/<slug>/` as `<name>.webp` and a small copy, `<name>-s.webp`.

## The demo

There is no server or database yet. `content/demo.json` holds the made-up events, messages and sign-in, and everything named “Sample” comes from it. The dashboard is at `/admin`, and its sign-in page shows the demo login. Changes made there, and anything sent through a form, stay in that browser. Set `"on"` to `false` to remove the samples.

## Credits

Photos by Shadman Samee and Ragib Hasan (CC BY-SA 2.0), Wasiul Bahar, Yves Tessier and Yahya (CC BY-SA 4.0), edited. Links are in the site footer. The IEEE logo belongs to IEEE.
