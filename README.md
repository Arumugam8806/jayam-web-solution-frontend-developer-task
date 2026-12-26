# Jayam Web Solution Frontend Developer Task

## Project overview

A responsive FitBegin fitness club homepage built from the supplied design reference. It includes a hero, facilities, about section, services, club feature, trainers, testimonials, blog and footer. The page supports light and dark themes, animated transitions and interactive dialogs.

## Technology used

- Next.js and React
- JavaScript and CSS
- Lucide React icons and Exo 2 typography

## Installation instructions

Install Node.js 20.9 or newer and npm. From the project directory, run:

```sh
npm ci
```

## Development command

```sh
npm run dev
```

Open http://localhost:3000 in your browser.

## Build command

```sh
npm run build
npm start
```

The production server runs on port 3000 by default.

## Deployment instructions

Import this repository into Vercel, select the Next.js preset and deploy. Use `npm ci` as the install command and `npm run build` as the build command if configuring them manually. Alternatively, deploy to a Node.js host, install dependencies with `npm ci`, build with `npm run build` and start with `npm start` using the host-provided port.

## Dependencies

Runtime dependencies are listed in `package.json` and locked in `package-lock.json`.

- `next` — application framework and server
- `react` and `react-dom` — UI rendering
- `lucide-react` — icons
- `@fontsource/exo-2` — locally bundled font files

## Assumptions

- The supplied reference defines the visual direction and section content.
- The project runs as a single homepage without a required backend or environment variables.
- Theme preferences are stored in the browser.

## Known limitations

- Newsletter and call request forms use browser local storage. Connect a backend or email service for real submissions.
- Some imagery comes from the supplied reference crops and may have limited resolution. Replace it with licensed originals for production use.
