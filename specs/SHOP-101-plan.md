# SHOP-101: Sort products on the Products page

## Application Overview

Test plan for story SHOP-101 (source: specs/SHOP-101-requirement.md): a logged-in customer sorts products by name and price on https://www.saucedemo.com.

**Starting state (applies to every test):** a new browser context with no session. The seed file tests/seed.spec.ts is an empty placeholder and does not log in, so each test must do this itself before its first step:
1. Open https://www.saucedemo.com
2. Enter `standard_user` in Username and `secret_sauce` in Password
3. Click "Login"
4. Confirm the URL is /inventory.html and the "Products" title is shown

Tests are independent and can run in any order.

**Product catalogue observed during exploration (6 products):**

| Name | Price |
|---|---|
| Sauce Labs Backpack | $29.99 |
| Sauce Labs Bike Light | $9.99 |
| Sauce Labs Bolt T-Shirt | $15.99 |
| Sauce Labs Fleece Jacket | $49.99 |
| Sauce Labs Onesie | $7.99 |
| Test.allTheThings() T-Shirt (Red) | $15.99 |

**Selectors:** dropdown `[data-test="product-sort-container"]` (accessible name "Sort products"), product card `[data-test="inventory-item"]`, name `[data-test="inventory-item-name"]`, price `[data-test="inventory-item-price"]`.

**Note on price ties:** two products cost $15.99. The requirement defines no tie-break rule, so tests must not assert their order relative to each other. Compare prices as numbers, not as text.

**Acceptance criteria coverage:** AC1: 1.1. AC2: 1.2. AC3: 1.3. AC4: 2.1. AC5: 2.2. AC6: 2.3. AC7: 3.1 and 3.2. Test 2.4 is an added edge case (switching back and repeating a sort).

**Out of scope (not tested):** cart and checkout; sorting by rating or category.

**Pass/fail:** a test passes only if every expected result holds; any mismatch is a failure.

## Test Scenarios

### 1. 1. Sort dropdown

**Seed:** `tests/seed.spec.ts`

#### 1.1. 1.1 Sort dropdown is visible on the Products page (AC1)

**File:** `tests/shop-101/sort-dropdown-visible.spec.ts`

**Steps:**
  1. Log in as described in the starting state
    - expect: The Products page is shown at /inventory.html
  2. Look at the header row of the Products page
    - expect: The sort dropdown ("Sort products") is visible
    - expect: The dropdown is enabled

#### 1.2. 1.2 Dropdown lists exactly four options in the required order (AC2)

**File:** `tests/shop-101/sort-dropdown-options.spec.ts`

**Steps:**
  1. Log in as described in the starting state
    - expect: The Products page is shown
  2. Read all options of the sort dropdown
    - expect: There are exactly 4 options, with no extra or duplicate entries
    - expect: In order they are: "Name (A to Z)", "Name (Z to A)", "Price (low to high)", "Price (high to low)"

#### 1.3. 1.3 Name (A to Z) is selected and applied by default (AC3)

**File:** `tests/shop-101/sort-default.spec.ts`

**Steps:**
  1. Log in as described in the starting state, without touching the dropdown
    - expect: The selected option is "Name (A to Z)"
    - expect: The label shown on the dropdown reads "Name (A to Z)"
  2. Read the product names from top to bottom
    - expect: The order is: Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red)

### 2. 2. Sort order

**Seed:** `tests/seed.spec.ts`

#### 2.1. 2.1 Name (Z to A) shows products in reverse alphabetical order (AC4)

**File:** `tests/shop-101/sort-name-z-to-a.spec.ts`

**Steps:**
  1. Log in as described in the starting state
    - expect: The Products page is shown
  2. Select "Name (Z to A)" in the sort dropdown
    - expect: "Name (Z to A)" is shown as the selected option
  3. Read the product names from top to bottom
    - expect: The order is: Test.allTheThings() T-Shirt (Red), Sauce Labs Onesie, Sauce Labs Fleece Jacket, Sauce Labs Bolt T-Shirt, Sauce Labs Bike Light, Sauce Labs Backpack

#### 2.2. 2.2 Price (low to high) shows the cheapest product first (AC5)

**File:** `tests/shop-101/sort-price-low-to-high.spec.ts`

**Steps:**
  1. Log in as described in the starting state
    - expect: The Products page is shown
  2. Select "Price (low to high)" in the sort dropdown
    - expect: "Price (low to high)" is shown as the selected option
  3. Read the name and price of every product from top to bottom
    - expect: The first product is Sauce Labs Onesie at $7.99
    - expect: Each price is greater than or equal to the one before it: 7.99, 9.99, 15.99, 15.99, 29.99, 49.99
    - expect: The last product is Sauce Labs Fleece Jacket at $49.99
    - expect: Each product keeps its own correct price from the catalogue table

#### 2.3. 2.3 Price (high to low) shows the most expensive product first (AC6)

**File:** `tests/shop-101/sort-price-high-to-low.spec.ts`

**Steps:**
  1. Log in as described in the starting state
    - expect: The Products page is shown
  2. Select "Price (high to low)" in the sort dropdown
    - expect: "Price (high to low)" is shown as the selected option
  3. Read the name and price of every product from top to bottom
    - expect: The first product is Sauce Labs Fleece Jacket at $49.99
    - expect: Each price is less than or equal to the one before it: 49.99, 29.99, 15.99, 15.99, 9.99, 7.99
    - expect: The last product is Sauce Labs Onesie at $7.99
    - expect: Each product keeps its own correct price from the catalogue table

#### 2.4. 2.4 Switching back and repeating a sort gives the same result (edge case)

**File:** `tests/shop-101/sort-switching.spec.ts`

**Steps:**
  1. Log in and record the product names in order
    - expect: 6 products are listed in A to Z order
  2. Select "Price (high to low)", then "Name (Z to A)"
    - expect: The list is in reverse alphabetical order, with no leftover effect from the price sort
  3. Select "Name (Z to A)" again
    - expect: The order does not change
  4. Select "Name (A to Z)"
    - expect: "Name (A to Z)" is selected
    - expect: The order matches the order recorded in the first step

### 3. 3. Product set is preserved

**Seed:** `tests/seed.spec.ts`

#### 3.1. 3.1 No sort option adds, removes or duplicates products (AC7)

**File:** `tests/shop-101/sort-preserves-products.spec.ts`

**Steps:**
  1. Log in and record the name and price of every product
    - expect: There are 6 products with 6 unique names
  2. Select "Name (Z to A)" and record all name and price pairs
    - expect: There are exactly 6 products
    - expect: Ignoring order, the pairs are identical to the recorded set, with none missing, added or duplicated
  3. Repeat for "Price (low to high)"
    - expect: Same 6 name and price pairs as the recorded set
  4. Repeat for "Price (high to low)"
    - expect: Same 6 name and price pairs as the recorded set
  5. Repeat for "Name (A to Z)"
    - expect: Same 6 name and price pairs as the recorded set

#### 3.2. 3.2 Rapid consecutive sorting does not corrupt the product list (AC7, edge case)

**File:** `tests/shop-101/sort-rapid-changes.spec.ts`

**Steps:**
  1. Log in as described in the starting state
    - expect: 6 products are listed
  2. Without pausing, select each of the four options in turn, repeat the cycle 3 times, and finish on "Price (low to high)"
    - expect: "Price (low to high)" is selected
  3. Read the product list
    - expect: There are exactly 6 products with 6 unique names
    - expect: The order is ascending by price, matching the final selection
