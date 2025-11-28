# Product List with Cart

## Overview

This is a responsive product list web application with a shopping cart feature. Users can add products to the cart, adjust quantities,
and confirm orders via a modal. The project stores the cart data in **LocalStorage**, so the cart persists even after page reloads.

## Features

* Display a list of products fetched from a JSON file.
* Add products to the cart.
* Increase or decrease product quantities in the cart.
* Remove items from the cart.
* Persistent cart using LocalStorage.
* Show total price dynamically.
* Confirm order with a modal showing:

  * Product names
  * Quantities
  * Total price
  * Buttons: **OK** and **Cancel**

## Technologies Used

* HTML5
* CSS3 (Responsive design with Grid and Flexbox)
* JavaScript (ES6+)
* LocalStorage

## Getting Started

1. Clone or download the repository.
2. Ensure `data.json` is in the correct path.
3. Open `index.html` in a browser.
4. Products will be loaded automatically.

## Live Link
https://afayad323-lgtm.github.io/product-list/

## File Structure

```
/project-root
  |-- index.html
  |-- main.js
  |-- style.css
  |-- data.json
```

## How to Use

1. Browse products.
2. Click **Add to Cart** to add items.
3. Use **+** or **-** to adjust quantities.
4. Click **Remove** to delete items from the cart.
5. Click **Confirm** to open the modal and review your order.
6. Click **OK** to finalize the order or **Cancel** to close the modal.

## Notes

* The app is fully responsive (Desktop & Mobile).
* The design follows a color palette with Red, Green, and Rose tones.
* Font: Arial, Helvetica, sans-serif
* Tested across common browsers.

## Author

Ahmed Fayad
