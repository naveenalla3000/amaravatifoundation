# Amaravati Foundation Website

Premium, modern, conversion-focused website for Amaravati Foundation (Education & Health Trust), built with Next.js App Router and Tailwind CSS.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- clsx + tailwind-merge

## Project Structure

```txt
app/
components/
components/ui/
data/
lib/
public/images/
styles/
```

## Pages Included

- Home
- About Us
- Education Programs
- Medical Tourism
- Impact Stories
- Blog
- Donate
- Partnerships
- Contact

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build & Production

```bash
npm run lint
npm run build
npm run start
```

## Deployment (Vercel)

1. Push the project to a Git repository.
2. Import the repository into Vercel.
3. Use default framework settings (`Next.js`).
4. Deploy.

## Notes

- Uses `next/font` for optimized typography (`Playfair Display` + `Inter`).
- Uses `next/image` with configured remote image domains (`Unsplash`, `Pexels`).
- All route pages include metadata and Open Graph tags.
