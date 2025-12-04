# Schröder Direkt - Regional Farm Marketplace

## Overview
Schröder Direkt is a regional farm-to-consumer marketplace platform that connects local farmers directly with customers. The platform allows farmers to sell their products without intermediaries, while customers can buy fresh, regional products directly from verified farms.

## Current State
**Phase:** Frontend Prototype Complete  
**Last Updated:** December 4, 2025

The frontend prototype is fully functional with all pages converted from the provided HTML mockups:
- Home/Landing page with hero, products, farms, and informational sections
- Product detail pages with full product information and add-to-cart functionality
- Farm profile pages showing farm details and their products
- Login/Registration page with farmer and customer roles
- Farmer Dashboard with KPIs, product management, and order tracking

## Project Structure

```
client/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── ui/              # Shadcn UI primitives
│   │   ├── examples/        # Component examples for preview
│   │   ├── Header.tsx       # Site navigation header
│   │   ├── Footer.tsx       # Site footer
│   │   ├── HeroSection.tsx  # Landing page hero
│   │   ├── ProductCard.tsx  # Product display cards
│   │   ├── FarmCard.tsx     # Farm display cards
│   │   ├── CategoryFilter.tsx # Product category filtering
│   │   ├── KPICard.tsx      # Dashboard KPI cards
│   │   ├── OrderCard.tsx    # Order display cards
│   │   ├── DashboardSidebar.tsx # Farmer dashboard sidebar
│   │   ├── ProductTable.tsx # Product management table
│   │   ├── InfoCard.tsx     # Information cards
│   │   ├── LoginForm.tsx    # Login/registration form
│   │   └── QuantitySelector.tsx # Product quantity selector
│   ├── pages/
│   │   ├── home.tsx         # Main landing page
│   │   ├── product.tsx      # Product detail page
│   │   ├── farm.tsx         # Farm profile page
│   │   ├── login.tsx        # Login/registration page
│   │   ├── dashboard.tsx    # Farmer dashboard
│   │   └── not-found.tsx    # 404 page
│   └── App.tsx              # Main app with routing
```

## Routes
- `/` - Home/Landing page
- `/produkt/:id` - Product detail page
- `/hof/:id` - Farm profile page
- `/login` - Login & Registration
- `/dashboard` - Farmer dashboard

## Design System
- **Primary Color:** Emerald (green) - `hsl(142 76% 36%)`
- **Typography:** Inter font
- **Border Radius:** Rounded (`rounded-md`, `rounded-2xl`, `rounded-3xl`)
- **Components:** Shadcn UI with Tailwind CSS
- See `design_guidelines.md` for complete guidelines

## Tech Stack
- **Frontend:** React, TypeScript, Wouter (routing), TanStack Query
- **Styling:** Tailwind CSS, Shadcn UI components
- **Build:** Vite
- **Backend:** Express.js (minimal, for serving frontend)

## Mock Data
Currently using mock data for demonstration (marked with `// todo: remove mock functionality`):
- Products list
- Farms list
- Orders
- Dashboard KPIs

## Next Steps (Backend Development)
When ready to implement full functionality:
1. Database schema for products, farms, orders, users
2. API endpoints for CRUD operations
3. Authentication system integration
4. Real-time order management
5. Payment processing integration
