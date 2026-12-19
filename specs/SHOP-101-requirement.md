# SHOP-101: Sort products on the Products page

## User Story
As a logged-in customer,
I want to sort the products by name and price,
so that I can find the product I want quickly.

## Preconditions
- URL: https://www.saucedemo.com
- Username: standard_user
- Password: secret_sauce
- User is logged in and is on the Products page

## Acceptance Criteria
1. The sort dropdown is visible on the Products page.
2. The dropdown has these options, in this order:
   - Name (A to Z)
   - Name (Z to A)
   - Price (low to high)
   - Price (high to low)
3. "Name (A to Z)" is selected by default.
4. "Name (Z to A)" shows the products in reverse alphabetical order.
5. "Price (low to high)" shows the cheapest product first.
6. "Price (high to low)" shows the most expensive product first.
7. Sorting does not add or remove any products.

## Out of Scope
- Cart and checkout
- Sorting by rating or category