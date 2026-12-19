# Sanjay — Developer Portfolio

A terminal-themed personal portfolio for a mobile engineer working in iOS (Swift/SwiftUI) and cross-platform development (Flutter).

The site plays a boot sequence in a retro CRT-style terminal over Matrix-style falling code, then prints a list of published apps with features, tech stack and store links.

## Features

- **Matrix rain background**: animated falling characters drawn on an HTML `<canvas>`. Resizes with the window.
- **Terminal boot sequence**: portfolio content is printed line by line and scrolls automatically.
- **CRT effects**: scanlines, flicker, vignette and a noise overlay, done in CSS. Scanlines are lighter on small screens.
- **Responsive**: works on phones and desktop screens.
- **Clickable store links**: App Store and Play Store URLs are highlighted in the terminal output.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router, Turbopack)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) 4
- [anime.js](https://animejs.com) 4, used by the `IPhoneShowcase` component
- [Geist](https://vercel.com/font) fonts via `next/font`

## Getting started

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/suunz/next-suunz-portfolio.git
cd next-suunz-portfolio
npm ci
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the dev server                 |
| `npm run build` | Build for production                 |
| `npm run start` | Serve the production build           |
| `npm run lint`  | Run ESLint                           |

Build output goes to `build/` instead of the default `.next/`. This is set by `distDir` in [next.config.ts](next.config.ts).

## Project structure

```
app/
  layout.tsx            Root layout, fonts and page metadata
  page.tsx              Home page; renders <Portfolio />
  globals.css           Tailwind and global styles
src/components/
  Portfolio.tsx         Terminal portfolio: Matrix rain, CRT effects, boot sequence
  IPhoneShowcase.tsx    Scroll-animated 3D iPhone mockup (anime.js); not currently rendered
public/                 Static assets
```

## Customizing

All portfolio text is in the `bootSequence` array in [src/components/Portfolio.tsx](src/components/Portfolio.tsx). Edit, add or remove lines there to change the projects, skills or intro. To change the speed of the typing effect, edit the interval at the end of that `useEffect`. It is currently 80 ms per line.

## Troubleshooting

**`'next' is not recognized`**: dependencies aren't installed. Run `npm ci`.

**`... .node is not a valid Win32 application`, `Cannot find module '../lightningcss.win32-x64-msvc.node'`, or "Turbopack is not supported on this platform"**: the dependency install didn't finish and some native modules are incomplete. Stop the dev server, then reinstall cleanly:

```bash
rm -rf node_modules build
npm ci
```

## Deployment

The app can be deployed to [Vercel](https://vercel.com/new) or any host that runs Next.js. See the [Next.js deployment docs](https://nextjs.org/docs/app/getting-started/deploying).

## Contact

tandukar2110@gmail.com
