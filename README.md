# Harvey Ji Portfolio

Interactive portfolio site for Harvey Ji, built around a desk-based interface that organizes projects, experience, awards, about, and resume materials.

Live site: https://harvey-systems-portfolio.harveyji.chatgpt.site

## Overview

This portfolio presents work across software, research computing, manufacturing systems, avionics maintenance, and decision-support projects. The main interface uses clickable desk objects to guide visitors through:

- Selected projects
- Professional and research experience
- Awards and credentials
- About profile
- Role-specific resumes

## Tech Stack

- Vinext
- React
- TypeScript
- Tailwind CSS
- Drizzle schema for the message database

## Local Development

```bash
pnpm install
pnpm run dev
```

## Build

```bash
pnpm run build
```

## Project Structure

- `app/InteractiveDesk.tsx`: main portfolio interface
- `app/portfolioData.ts`: portfolio content data
- `app/globals.css`: visual styling and responsive layout
- `public/objects/`: portfolio images and project visuals
- `public/files/`: resume and evidence files
