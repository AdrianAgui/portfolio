# AdrianAgui portfolio

My personal site: who I am, what I have worked on and how to reach me.
It is live at [adrianagui.vercel.app](https://adrianagui.vercel.app).

## Stack

Angular 22 with standalone components, signals and no zone.js.
Texts are in English and Spanish, with ngx-translate.
The contact form sends messages by email through [Web3Forms](https://web3forms.com).

## Commands

Needs Node 24.

```bash
npm ci
npm start        # dev server at http://localhost:4200
npm run check    # lint and production build
```

## Structure

```
public/          images and translations (i18n/en.json, i18n/es.json)
src/app/
  core/          theme and language state, browser storage
  data/          content: profile, experience, projects and skills
  layout/        header, menus, footer and floating links
  sections/      one folder per section of the page
  shared/        small reusable components
```

To add a project, add it to `src/app/data/projects.ts`, its image to `public/img` and its texts to both translation files.
