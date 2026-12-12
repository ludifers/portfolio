# NovaBlooma Portfolio

Personal portfolio site for Shaya Akbari, a Computer Engineering senior at the University of Central Florida focused on embedded systems, sensor integration, digital design, and hardware-software projects.

Live site: [https://novablooma.com](https://novablooma.com)

## Overview

This portfolio leads with embedded systems and hardware-software integration, alongside supporting work in simulation, application development, and AI tools.

## Featured Projects

- **N.A.V.I. Smart Wheelchair** - Raspberry Pi 5 and ESP32 powered-wheelchair prototype with computer vision, distance sensing, and embedded safety controls. Its page includes key results, system architecture diagrams, prototype test results, and the senior design demo video.
- **Interactive Desktop Aquarium** - ESP32-S3 desktop aquarium prototype with a TFT display, an ambient light sensor, and a custom enclosure (in progress).
- **Deadman's Tale** - Unity pirate adventure game with exploration, combat, progression, multiplayer systems, and custom UI.

More projects are listed in the project archive.

## Project Pages

Each project page is generated from its entry in `src/data/projects.js`. Optional fields add sections only when present:

- `keyResults` - headline result cards under the overview
- `systemDesign` - system architecture signal flow and control flow diagrams
- `prototypeTesting` - engineering requirement specifications and overall test results tables
- `futureWork` - reflection section
- `links.demo` - a YouTube link is embedded as a demo video; other links open in a new tab

## Tech Stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- React Router

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
src/
  components/        Reusable portfolio sections and UI components
  data/projects.js   Project content shown on the portfolio
  pages/             Route-level pages
  styles/            Shared styling

public/
  brand/             NovaBlooma brand assets
  projects/          Project preview images
  certificates/      Certificate images
```

## Deployment

The site is deployed from this GitHub repository to [https://novablooma.com](https://novablooma.com).

## Notes

Private secrets, environment files, API keys, and generated dependency folders should not be committed.
