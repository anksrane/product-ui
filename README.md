# Premium Outdoor Gear Store - Product Detail Page

A responsive Product Detail Page (PDP) built using React and Vite.

## Tech Stack

* React 19
* Vite
* React Router DOM
* Context API
* CSS Modules
* Fake Store API
* Local Storage

## Features

* Product data fetched from Fake Store API
* Responsive product detail page
* Image gallery with thumbnail navigation
* Mobile and desktop thumbnail scrolling
* Dot indicator for active image
* Color and size variant selection
* Stock-aware variant handling
* Quantity selector with stock limits
* Add to Cart functionality
* Cart persistence using localStorage
* URL-based deep linking for selected variants
* Product details section

  * Tabs on desktop
  * Accordion on mobile
* Delivery estimate
* Responsive design for mobile and desktop

## Project Structure

```txt
src/
├── assets
├── components
├── context
├── data
├── hooks
├── pages
├── routes
├── services
├── styles
```

## Setup

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Create production build:

```bash
npm run build
```

## Design Decisions

A detailed explanation of key implementation decisions can be found in the DECISIONS.md file.

## Future Improvements

* Product listing page
* Dedicated cart page
* Product image zoom
* Unit testing
* API-driven inventory management
* Product search and filtering

## Live Demo

https://product-ui-ankit.vercel.app/
