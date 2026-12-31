# ramaitrefolio

## Content and backoffice

The content comes from the NestJS API in `../backoffice-portfolio-backend` (see its README to start it and create the admin account). Copy `.env.example` to `.env.local` and set `API_URL`: it is needed by `next build` too, which reads the content from the API.

API calls use TanStack Query: `hooks/useContent.ts` reads (`useQuery`), `hooks/useContentMutations.ts` and `hooks/useAuth.ts` write (`useMutation`). `hooks/useUiStore.ts` is the Zustand store, for the state of the interface only (menu, contact panel, selected job). Every custom hook lives in `hooks/`. The browser only talks to this site's `/api` routes, which add the session kept in an `httpOnly` cookie before calling NestJS. A public page wraps its content in `<PrefetchContent keys={[…]}>`, so that its HTML is complete: list there every collection the page reads.

The backoffice is at `/admin`. Changes made there show on the site at once; changes made straight through the API show within 5 minutes. Without `API_URL`, the site serves `data/*.ts` and has no backoffice.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
