his is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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
Open http://localhost:3000 with your browser to see the result.

You can start editing the page by modifying app/page.tsx. The page auto-updates as you edit the file.

This project uses next/font to automatically optimize and load Geist, a new font family for Vercel.

Learn More
To learn more about Next.js, take a look at the following resources:

Next.js Documentation - learn about Next.js features and API.

Learn Next.js - an interactive Next.js tutorial.

You can check out the Next.js GitHub repository - your feedback and contributions are welcome!

Deploy on Vercel
The easiest way to deploy your Next.js app is to use the Vercel Platform from the creators of Next.js.

Check out our Next.js deployment documentation for more details.

FakeStore Explorer
A modern React/Next.js e-commerce product exploration app built with TypeScript, featuring advanced search, filtering, sorting, and favorites functionality.

Features
Product Listing: Grid view with product cards showing images, prices, ratings

Advanced Search: Debounced global search across product titles and descriptions

Smart Filtering: Filter by category, price range, and minimum rating

Flexible Sorting: Sort by title, price, rating, or category in ascending/descending order

Favorites Management: Add/remove favorites with localStorage persistence

Bulk Operations: Select multiple favorites for bulk removal

Responsive Design: Mobile-first design that works on all screen sizes

Performance Optimized: Request caching, debounced search, and pagination

Tech Stack
Framework: Next.js 16 with App Router

Language: TypeScript

Styling: Tailwind CSS

State Management: React Hooks

API: FakeStore API

Testing: Jest + React Testing Library

API Choice
FakeStore API (https://fakestoreapi.com)

Why FakeStore API?

Realistic e-commerce data structure

Rich product information (images, categories, ratings, prices)

Reliable and free to use

Well-documented endpoints

Suitable for demonstrating all required features

Available Scripts
bash
npm test

npm run test:watch

npm run build

npm start

npm run lint
Testing
Run the test suite:

bash
npm test
Tests include:

Unit tests for custom hooks

Component testing with React Testing Library

Mocked API responses

Pages
Home (/): Product listing with search, filters, and pagination

Product Detail (/product/[id]): Individual product information

Favorites (/favorites): Manage favorite products with bulk actions

Architecture Decisions
Component-Based: Modular, reusable components

Custom Hooks: Separated business logic

Type Safety: Comprehensive TypeScript coverage

Performance: Caching, debouncing, and memoization

State Management: React hooks with localStorage persistence

Potential Improvements
Virtualized lists for large datasets

Server-side rendering for better SEO

Advanced filtering options

Product comparison feature

Offline support with PWA

Internationalization

Notes
Favorites are persisted in localStorage

API responses are cached for 5 minutes

Search is debounced with 300ms delay

Input validation prevents negative prices

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- tests/hooks/useDebounce.test.ts
```
