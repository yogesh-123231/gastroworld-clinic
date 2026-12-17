# Gastroworld Clinic website

Next.js (App Router), JavaScript and Tailwind CSS.

## Run
Needs Node.js 18.17 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Folder structure
```
src/
  app/                 Routes only (thin files that call a feature)
  features/
    home/              Home page sections
    about/             About page
    doctor/            Doctor profile and doctor card
    services/          Service pages (template, tabs, content)
    testimonials/      Review slider
    stats/             Number band
    case-studies/      List and detail
    appointments/      Appointment form and page
    contact/           Contact form and page
    newsletter/        Footer email signup
    faq/  blog/  search/
  shared/
    components/layout/ Header, footer, page banner
    components/ui/     Button, accordion, cards, headings
    config/            Menu and social links
    hooks/  lib/  styles/
public/                Images and fonts
```
Each feature keeps its `components/` and, where it has content, its `data/` (JSON). Edit text there.

## Forms
Copy `.env.example` to `.env.local` and add your SMTP details. Without them the forms show an error.
