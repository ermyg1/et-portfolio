# Ermias Tadesse Kifle — Professional Portfolio

A responsive portfolio for selected software projects, website services and applied AI prototypes. Maintained by **Ermias Tadesse Kifle**.

**Live:** [ermiastadesse.dev](https://ermiastadesse.dev/). The former .co.uk site redirects to the equivalent URL; the professional contact is `hello@ermiastadesse.dev`.

## Stack and structure

- React and React Router for the application and routes.
- Vite for development and static builds; npm lockfile for reproducible dependencies.
- Tailwind and component CSS for the layout; JSX for the application and TSX for Signal Core.
- `src/pages`: home, blog and online CV. `src/components/home/SignalCore.tsx`: dependency-free SVG rendering of a perspective-projected 3D model.
- `public/`: Apache routing, robots and sitemap assets.

Signal Core rotates only on request using labelled, keyboard-operable buttons. It requires no WebGL, starts without animation, and provides angle feedback for assistive technology. The contact route is a standard email link, with a separate copy button and a fallback for unavailable clipboard access. The site does not require environment variables or a backend.

## Develop and verify

Use the Node version in `.nvmrc`.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Exercise navigation, the rotation controls, mail link and clipboard fallback on desktop and mobile. Check keyboard focus, reduced motion, contrast, and direct requests to `/blog` and `/resume`. Keep third-party images, testimonials and identity details out of the site unless publication is approved.

## Release and maintenance

Deploy only the reviewed `dist/` to the existing Apache/Hostinger site. Back up and rehearse recovery of the current files first. Deploy the reviewed `.htaccess` and route entry files together so direct requests retain route-specific metadata and the old website URLs preserve their paths and queries. Do not change the .co.uk email DNS records. Verify the live build and enquiry link after publication; restore the saved previous build if the release fails.

Project assets remain subject to the owner's rights and any stated third-party licences. Dependency licences are supplied with their respective packages.
