# DECISIONS.md

## Architectural Decision

One of the key decisions in this project was choosing Context API instead of Redux Toolkit for state management.

The application currently has a single shared global concern: cart management. Context API provides a simple and lightweight solution without introducing additional boilerplate. Redux Toolkit would become more beneficial if the application expanded into a larger ecommerce platform with multiple shared states such as authentication, wishlist management, product filters, order history, and checkout flows.

I also decided to synchronize the selected product variant with the URL using query parameters. This makes the page deep-linkable, allows users to refresh the page without losing their selected variant, and enables sharing specific product configurations through a URL.

## Product Details UX Decision

The assignment allowed either Tabs or Accordion for the Product Details section.

I chose a responsive approach:

* Tabs on desktop
* Accordion on mobile

Tabs provide quicker navigation between sections on larger screens and allow users to switch between content areas efficiently.

On mobile devices, accordions provide a better user experience because horizontal tab navigation can become cramped and less discoverable on smaller screens.

This approach provides a more optimized experience across different device sizes while reusing the same content structure.

## Image Gallery Decision

The image gallery was implemented with horizontally scrollable thumbnails and active image indicators.

Instead of limiting the gallery to a fixed number of thumbnails, the implementation supports an arbitrary number of images without affecting the page layout. This prevents thumbnails from overflowing into the product information section and scales better for future product data.

I intentionally did not implement a complex image zoom interaction. Given the assignment timeline, I prioritized completing the core requirements and maintaining a clean, stable user experience.

## What I Would Improve With More Time

If more time were available, I would make the following improvements:

* Replace the mock variant inventory data with a dedicated API-driven inventory system.
* Add unit tests covering variant selection, stock handling, quantity limits, URL synchronization, and cart functionality.
* Implement image zoom and thumbnail auto-scroll behavior similar to modern ecommerce platforms.
* Build a dedicated Cart page to allow users to review, update, and remove products before checkout.
* Build a Product Listing Page (PLP) with product browsing, filtering, sorting, and navigation into the Product Detail Page.
* Add mock checkout and order confirmation flows to demonstrate a more complete ecommerce journey.
* Introduce performance optimizations such as code splitting, route-based lazy loading, and image optimization.

## Trade-offs

Due to the limited assignment timeline, I focused on delivering all core functional requirements with clean component structure, responsive behavior, maintainable state management, and a scalable architecture rather than building additional pages or advanced ecommerce features.

My priority was ensuring correctness, usability, and code organization before expanding the application scope.
