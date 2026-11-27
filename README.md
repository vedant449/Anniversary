# Anniversary Surprise

A responsive React + Vite anniversary experience. Names, date, message, timeline entries, and gallery captions are editable in `src/data/anniversaryData.js`.

## Run locally

Requires Node.js 18 or newer.

```sh
npm install
npm run dev
```

Vite prints the local URL, usually `http://localhost:5173/`. Create a production build with `npm run build`; the static site is written to `dist/`.

## Personalize

Edit `fatherName`, `motherName`, and `anniversaryDate` in `src/data/anniversaryData.js`. Update `personalMessage` in the same file to change the letter. Edit the `milestones` array to change timeline dates and descriptions. The gallery filenames, alt text, and captions are in the `photos` array.

## Add photos and music

Put your six photos in `public/images/` using these exact filenames, or change the `file` values in the config to match your own names:

- `wedding.jpg`
- `memory1.jpg`
- `memory2.jpg`
- `family1.jpg`
- `family2.jpg`
- `together.jpg`

Keep the originals; the gallery uses `object-fit: cover` in its fixed frames and `object-fit: contain` in the enlarged viewer. Missing images display a decorative placeholder.

Add an instrumental track that you have permission to use as `public/music/anniversary-music.mp3`. Music begins only after the visitor presses the surprise button. The floating control pauses and resumes it without restarting on section navigation. If the file is absent or cannot be played, the rest of the site continues normally.

## Deploy

The project is a static Vite site. Push the project to a Git provider, then import it into Vercel or Netlify with these settings:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

Both platforms detect Vite automatically in most cases. After deployment, the platform will provide the public URL; there is no public URL until a hosting account deploys the project. Local assets in `public/` are included automatically.