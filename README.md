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

# Client-Side Data Fetching in Next.js

Next.js supports multiple data fetching and rendering strategies that help balance performance, SEO, and user experience.

---

## Data Fetching & Rendering Strategies in Next.js

### 1. Static Site Generation (SSG)

- Data is fetched at **build time**
- HTML is generated **once** and reused
- Very fast
- Highly SEO-friendly

---

### 2. Server-Side Rendering (SSR)

- Data is fetched on **every request** on the server
- Page is rendered **before** being sent to the browser
- Good SEO
- Slightly slower than SSG

---

### 3. Client-Side Rendering (CSR)

- Page is rendered in the **browser first**
- Data is fetched **after page load**
- Best suited for:
  - User-specific data
  - Frequently changing data

---

### 4. Incremental Static Regeneration (ISR)

- Combination of SSG with periodic updates
- Static pages refresh in the background
- Keeps content fresh without rebuilding the entire site

---

👉 **In this project, the primary focus is on Client-Side Rendering (CSR).**

---

## What is Client-Side Rendering (CSR)?

### Definition

In Client-Side Rendering, the application loads first in the browser, and data is fetched **after the component mounts** using client-side JavaScript.

**Flow:**


---

## Key Characteristics of CSR

- Page loads first with **minimal HTML**
- API calls happen **inside the browser**
- Data is fetched using:
  - `useEffect` + `fetch`
  - or `useSWR`
- SEO is weaker compared to SSR and SSG
- Ideal for user-specific or frequently changing data

---

## When CSR Happens in Next.js (App Router)

Client-Side Rendering happens when:

- `"use client"` is used
- Client-side hooks are used, such as:
  - `useState`
  - `useEffect`
  - `useRouter`
  - `useParams`

---

## Example Use Case Implemented

- Display a list of users
- Click on a user
- Navigate to that user’s detail page
- Fetch user data using the user ID **on the client**

--- 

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
