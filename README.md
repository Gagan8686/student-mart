# Student Mini Mart (HTML, CSS, JS)

A modern, responsive student-focused e-commerce frontend built using vanilla HTML, CSS, and JavaScript.

## Features

- Home page with hero, categories, and featured products
- Login/Signup UI with basic form validation
- Products page with search + category filters
- Cart page with quantity updates, remove item, total calculation
- Checkout page with order form, payment option, order summary
- Persistent cart and auth using `localStorage`
- Dark mode toggle
- Wishlist toggle (heart icon on product cards)
- Reusable navbar/footer and modular page setup

## Project Structure

- `index.html` - Home page
- `products.html` - Product listing with filter/search
- `product.html` - Individual product details page
- `favourites.html` - Saved favourite products page
- `student-gadgets.html` - Dedicated Student Gadgets category page
- `electronics.html` - Dedicated Electronics category page
- `stationery.html` - Dedicated Stationery category page
- `auth.html` - Login/Signup page
- `cart.html` - Cart page
- `checkout.html` - Checkout page
- `styles.css` - Shared responsive styling
- `app.js` - Shared app logic and localStorage state

## Run Locally

1. Open the folder in VS Code/Cursor.
2. Use Live Server extension and open `index.html`.
   - Or simply open `index.html` in your browser.

## Notes

- This is a frontend-only implementation (no backend/database).
- Authentication and cart are simulated with browser `localStorage`.
