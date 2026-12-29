# Sakharov Prize: Freedom of Thought

An EPAS (European Parliament Ambassador School) project by the 10th High School of Thessaloniki, in English, French, German and Greek.

## Run it

```sh
bun install
bun run dev
bun run test
```

`npm install` and `npm run dev` work too.

## Deploy on Vercel

Import the repository in Vercel and keep the default settings. The build detects Vercel and writes its output in Vercel's format. No environment variables are needed.

## Where things are

| What | Where |
| --- | --- |
| Texts, one file per language | `src/i18n/` |
| Timeline dates, quiz answers, sources, file paths | `src/content/` |
| Page sections | `src/components/site/` |
| Photos, slides, presentations, audio, transcript | `public/media/` |
| Fonts | `public/fonts/` |

To replace a presentation or the audio, overwrite the file under `public/media/` and update `src/content/media.ts`.
The site copies of the NotebookLM deck and the audio are compressed for the web, because Git accepts files up to 10 MB here.

## Rights

Photo credits and licences are in `src/content/photos.ts` and in the site footer. Source Serif 4 and Source Sans 3 are licensed under the SIL Open Font License 1.1. This is a student project, not an official European Parliament website.
