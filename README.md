# Firekidplayz Online Store

![App Preview](https://imgix.cosmicjs.com/1ab92bb0-351e-11f1-9c7c-2d56a2afed1e-autopilot-photo-1495474472287-4d71bcdd2085-1775853883873.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A vibrant, modern online store for **Firekidplayz** built with Next.js 16 and Cosmic CMS. Features a dynamic product catalog, category browsing, customer reviews with star ratings, and a fire-themed design that brings energy to every page.

## Features

- 🏠 **Dynamic Homepage** — Hero section, featured products, categories, and latest reviews
- 📦 **Product Catalog** — Browse all products with search and category filtering
- 🏷️ **Category Pages** — Dedicated pages for each product category
- 📄 **Product Detail Pages** — Full product info, gallery, pricing, inventory status, and reviews
- ⭐ **Customer Reviews** — Star ratings and comments linked to products
- 🔍 **Search & Filter** — Find products quickly with real-time filtering
- 📱 **Fully Responsive** — Mobile-first design with Tailwind CSS
- 🔥 **Fire-Themed Design** — Bold colors matching the Firekidplayz brand
- ⚡ **Server-Side Rendering** — Fast page loads with Next.js 16 App Router
- 🎯 **Type-Safe** — Full TypeScript with strict typing

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69d960f5927620232a572d51&clone_repository=69d96222927620232a572da1)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews."

### Code Generation Prompt

> "Build a Next.js application for an online business called 'Firekidplayz'. The content is managed in Cosmic CMS with the following object types: product-categories, products, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [React 19](https://react.dev/) — UI library
- [TypeScript](https://www.typescriptlang.org/) — Type-safe development
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS for content management
- [@cosmicjs/sdk](https://www.npmjs.com/package/@cosmicjs/sdk) — Cosmic JavaScript SDK

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with a bucket configured

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd firekidplayz-store
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
Create a `.env.local` file with your Cosmic credentials:
```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

### Fetching Products
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Product by Slug
```typescript
const { object: product } = await cosmic.objects
  .findOne({ type: 'products', slug: 'my-product' })
  .props(['id', 'title', 'slug', 'metadata', 'content'])
  .depth(1)
```

### Fetching Reviews for a Product
```typescript
const { objects: reviews } = await cosmic.objects
  .find({ type: 'reviews', 'metadata.product': productId })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application uses three Cosmic object types:

| Object Type | Slug | Description |
|---|---|---|
| Products | `products` | Store products with pricing, images, and inventory |
| Product Categories | `product-categories` | Product organization categories |
| Reviews | `reviews` | Customer reviews with star ratings |

### Content Model Structure

**Products**: description, price, featured_image, gallery, inventory_status, category
**Product Categories**: name, description, image
**Reviews**: reviewer_name, rating, comment, product

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Add environment variables (COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, COSMIC_WRITE_KEY)
4. Deploy

### Netlify
1. Push your code to GitHub
2. Import the repository on [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Add environment variables
5. Deploy

<!-- README_END -->