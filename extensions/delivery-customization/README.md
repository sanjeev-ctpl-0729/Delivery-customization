# Delivery Customization Function

This Shopify Function allows you to customize delivery options at checkout by hiding, reordering, or renaming shipping methods based on various criteria.

## Table of Contents

- [Overview](#overview)
- [Setup](#setup)
- [Available Operations](#available-operations)
  - [1. Hiding Delivery Options](#1-hiding-delivery-options)
  - [2. Reordering Delivery Options](#2-reordering-delivery-options)
  - [3. Renaming Delivery Options](#3-renaming-delivery-options)
- [Configuration](#configuration)
- [Examples](#examples)
- [Testing](#testing)

---

## Overview

This function runs at checkout and can modify the delivery options presented to customers. It supports three main operations:

1. **Hide** - Remove specific delivery options from checkout
2. **Reorder** - Change the order in which delivery options appear
3. **Rename** - Modify the display name of delivery options

## Setup

### Prerequisites

- Shopify app with Functions API access
- Node.js and npm installed
- Shopify CLI

### Installation

1. Clone or navigate to this extension directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Deploy the function:
   ```bash
   shopify app deploy
   ```

### GraphQL Query Fields

The function queries the following fields from delivery options:

```graphql
{
  handle          # Required - Unique identifier
  title           # Optional - Display name
  code            # Optional - Delivery method code
  description     # Optional - Description text
  cost {
    amount        # Required - Delivery cost
  }
}
```

---

## Available Operations

### 1. Hiding Delivery Options

Hide delivery options based on various criteria to control which shipping methods are available to customers.

#### Example 1.1: Hide by Title (Keyword Match)

**Use Case**: Hide all delivery options with "Free" in the title

```javascript
const operations = [];
const deliveryGroups = input?.cart?.deliveryGroups ?? [];

deliveryGroups.forEach((group) => {
  const deliveryOptions = group?.deliveryOptions ?? [];
  if (deliveryOptions.length === 0) return;
  
  deliveryOptions.forEach((option) => {
    const title = option.title || "";
    const handle = option.handle || "";
    
    // Hide if title contains "Free" (case-insensitive)
    if (title.toLowerCase().includes("free")) {
      operations.push({
        deliveryOptionHide: {
          deliveryOptionHandle: handle
        }
      });
    }
  });
});

if (operations.length === 0) return NO_CHANGES;
return { operations };
```

**Keywords you can use**: "free", "express", "standard", "economy", "overnight", etc.

---

#### Example 1.2: Hide by Price (Cost Threshold)

**Use Case**: Hide expensive shipping options (e.g., over $15)

```javascript
const operations = [];
const deliveryGroups = input?.cart?.deliveryGroups ?? [];

deliveryGroups.forEach((group) => {
  const deliveryOptions = group?.deliveryOptions ?? [];
  if (deliveryOptions.length === 0) return;
  
  deliveryOptions.forEach((option) => {
    const handle = option.handle || "";
    const amount = parseFloat(option.cost?.amount || 0);
    
    // Hide if cost is greater than $15
    if (amount > 15) {
      operations.push({
        deliveryOptionHide: {
          deliveryOptionHandle: handle
        }
      });
    }
  });
});

if (operations.length === 0) return NO_CHANGES;
return { operations };
```

**Use Cases**:
- Hide expensive shipping: `amount > 20`
- Hide free shipping: `amount === 0`
- Hide cheap shipping: `amount < 5`
- Hide specific price range: `amount >= 10 && amount <= 20`

---

#### Example 1.3: Hide Fastest Delivery Options

**Use Case**: Hide express/priority shipping options

```javascript
const operations = [];
const fastKeywords = ["express", "overnight", "next day", "same day", "priority", "expedited", "rush"];
const deliveryGroups = input?.cart?.deliveryGroups ?? [];

deliveryGroups.forEach((group) => {
  const deliveryOptions = group?.deliveryOptions ?? [];
  if (deliveryOptions.length === 0) return;
  
  deliveryOptions.forEach((option) => {
    const title = (option.title || "").toLowerCase();
    const code = (option.code || "").toLowerCase();
    const description = (option.description || "").toLowerCase();
    const handle = option.handle || "";
    
    // Check if it's a fast delivery option
    const isFast = fastKeywords.some(keyword => 
      title.includes(keyword) || code.includes(keyword) || description.includes(keyword)
    );
    
    if (isFast) {
      operations.push({
        deliveryOptionHide: {
          deliveryOptionHandle: handle
        }
      });
    }
  });
});

if (operations.length === 0) return NO_CHANGES;
return { operations };
```

**To hide slowest options instead**, use these keywords:
```javascript
const slowKeywords = ["economy", "standard", "ground", "regular", "saver", "basic"];
```

---

### 2. Reordering Delivery Options

Change the order in which delivery options appear at checkout. Lower index = higher position.

#### Example 2.1: Reorder by Price (Most Expensive First)

**Use Case**: Show premium shipping options at the top

```javascript
const operations = [];
const deliveryGroups = input?.cart?.deliveryGroups ?? [];

deliveryGroups.forEach((group) => {
  const deliveryOptions = group?.deliveryOptions ?? [];
  if (deliveryOptions.length === 0) return;
  
  // Create array of delivery options with their prices
  const optionsWithPrices = deliveryOptions.map((option, index) => ({
    handle: option.handle,
    price: parseFloat(option.cost.amount),
    originalIndex: index
  }));
  
  // Sort by price in descending order (highest price first)
  const sortedOptions = [...optionsWithPrices].sort((a, b) => b.price - a.price);
  
  // Create move operations for options that need to be reordered
  sortedOptions.forEach((option, targetIndex) => {
    if (option.originalIndex !== targetIndex) {
      operations.push({
        deliveryOptionMove: {
          deliveryOptionHandle: option.handle,
          index: targetIndex
        }
      });
    }
  });
});

if (operations.length === 0) return NO_CHANGES;
return { operations };
```

**To sort cheapest first**, change the sort to:
```javascript
const sortedOptions = [...optionsWithPrices].sort((a, b) => a.price - b.price);
```

---

#### Example 2.2: Move Specific Option to First Position

**Use Case**: Always show "Express" shipping first

```javascript
const operations = [];
const deliveryGroups = input?.cart?.deliveryGroups ?? [];

deliveryGroups.forEach((group) => {
  const deliveryOptions = group?.deliveryOptions ?? [];
  if (deliveryOptions.length === 0) return;
  
  deliveryOptions.forEach((option, currentIndex) => {
    const title = option.title || "";
    const handle = option.handle || "";
    
    // Move "Express" to position 0 (first)
    if (title.toLowerCase().includes("express")) {
      if (currentIndex !== 0) {
        operations.push({
          deliveryOptionMove: {
            deliveryOptionHandle: handle,
            index: 0
          }
        });
      }
    }
  });
});

if (operations.length === 0) return NO_CHANGES;
return { operations };
```

---

#### Example 2.3: Move Specific Option to Custom Position

**Use Case**: Move "Standard Shipping" to third position

```javascript
const operations = [];
const deliveryGroups = input?.cart?.deliveryGroups ?? [];
const titleToMove = "Standard Shipping"; // Exact title to match
const targetPosition = 2; // 0 = first, 1 = second, 2 = third, etc.

deliveryGroups.forEach((group) => {
  const deliveryOptions = group?.deliveryOptions ?? [];
  if (deliveryOptions.length === 0) return;
  
  deliveryOptions.forEach((option, currentIndex) => {
    const title = option.title || "";
    const handle = option.handle || "";
    
    // Move if title matches exactly (case-insensitive)
    if (title.toLowerCase() === titleToMove.toLowerCase()) {
      if (currentIndex !== targetPosition) {
        operations.push({
          deliveryOptionMove: {
            deliveryOptionHandle: handle,
            index: targetPosition
          }
        });
      }
    }
  });
});

if (operations.length === 0) return NO_CHANGES;
return { operations };
```

**Index positions**:
- `0` = First position (top)
- `1` = Second position
- `2` = Third position
- And so on...

---

### 3. Renaming Delivery Options

Modify the display names of delivery options to provide more context or clarity to customers.

#### Example 3.1: Add Delivery Timeframe

**Use Case**: Rename "Standard" to "Standard Shipping (3-5 days)"

```javascript
const operations = [];
const deliveryGroups = input?.cart?.deliveryGroups ?? [];

deliveryGroups.forEach((group) => {
  const deliveryOptions = group?.deliveryOptions ?? [];
  if (deliveryOptions.length === 0) return;
  
  deliveryOptions.forEach((option) => {
    const title = option.title || "";
    const handle = option.handle || "";
    
    // Rename "Standard" to include delivery timeframe
    if (title.toLowerCase().includes("standard")) {
      operations.push({
        deliveryOptionRename: {
          deliveryOptionHandle: handle,
          title: "Standard Shipping (3-5 business days)"
        }
      });
    }
  });
});

if (operations.length === 0) return NO_CHANGES;
return { operations };
```

---

#### Example 3.2: Add "FREE" Prefix to Zero-Cost Options

**Use Case**: Highlight free shipping options

```javascript
const operations = [];
const deliveryGroups = input?.cart?.deliveryGroups ?? [];

deliveryGroups.forEach((group) => {
  const deliveryOptions = group?.deliveryOptions ?? [];
  if (deliveryOptions.length === 0) return;
  
  deliveryOptions.forEach((option) => {
    const title = option.title || "";
    const handle = option.handle || "";
    const amount = parseFloat(option.cost?.amount || 0);
    
    // Add "FREE" prefix if cost is $0
    if (amount === 0 && !title.toLowerCase().includes("free")) {
      operations.push({
        deliveryOptionRename: {
          deliveryOptionHandle: handle,
          title: `FREE ${title}`
        }
      });
    }
  });
});

if (operations.length === 0) return NO_CHANGES;
return { operations };
```

---

#### Example 3.3: Add Delivery Time to Express Options

**Use Case**: Add "Next Day Delivery" to express shipping

```javascript
const operations = [];
const deliveryGroups = input?.cart?.deliveryGroups ?? [];

deliveryGroups.forEach((group) => {
  const deliveryOptions = group?.deliveryOptions ?? [];
  if (deliveryOptions.length === 0) return;
  
  deliveryOptions.forEach((option) => {
    const title = option.title || "";
    const handle = option.handle || "";
    
    // Add delivery time to express options
    if (title.toLowerCase().includes("express")) {
      operations.push({
        deliveryOptionRename: {
          deliveryOptionHandle: handle,
          title: `${title} (Next Day Delivery)`
        }
      });
    }
  });
});

if (operations.length === 0) return NO_CHANGES;
return { operations };
```

---

## Configuration

### Using Metafields

You can make your function configurable by reading values from metafields:

```javascript
const configuration = input?.deliveryCustomization?.metafield?.jsonValue ?? {};

// Example configuration structure:
{
  "hiddenTitles": ["Free Shipping", "Economy"],
  "maxPrice": 20,
  "titleToMove": "Express Shipping",
  "targetIndex": 0
}
```

### Accessing Configuration

```javascript
const hiddenTitles = configuration.hiddenTitles || [];
const maxPrice = configuration.maxPrice || 50;
const titleToMove = configuration.titleToMove || "Express";
```

---

## Examples

### Real-World Scenarios

#### Scenario 1: Hide Free Shipping for International Orders

```javascript
const operations = [];
const deliveryGroups = input?.cart?.deliveryGroups ?? [];

deliveryGroups.forEach((group) => {
  const countryCode = group?.deliveryAddress?.countryCode || "";
  const deliveryOptions = group?.deliveryOptions ?? [];
  
  deliveryOptions.forEach((option) => {
    const title = option.title || "";
    const handle = option.handle || "";
    
    // Hide free shipping for non-US orders
    if (countryCode !== "US" && title.toLowerCase().includes("free")) {
      operations.push({
        deliveryOptionHide: {
          deliveryOptionHandle: handle
        }
      });
    }
  });
});

return operations.length > 0 ? { operations } : NO_CHANGES;
```

#### Scenario 2: Promote Express Shipping (Move to Top + Rename)

```javascript
const operations = [];
const deliveryGroups = input?.cart?.deliveryGroups ?? [];

deliveryGroups.forEach((group) => {
  const deliveryOptions = group?.deliveryOptions ?? [];
  
  deliveryOptions.forEach((option, currentIndex) => {
    const title = option.title || "";
    const handle = option.handle || "";
    
    if (title.toLowerCase().includes("express")) {
      // Move to first position
      if (currentIndex !== 0) {
        operations.push({
          deliveryOptionMove: {
            deliveryOptionHandle: handle,
            index: 0
          }
        });
      }
      
      // Rename to highlight
      operations.push({
        deliveryOptionRename: {
          deliveryOptionHandle: handle,
          title: `⚡ ${title} - Guaranteed Next Day`
        }
      });
    }
  });
});

return operations.length > 0 ? { operations } : NO_CHANGES;
```

#### Scenario 3: Hide Expensive Options for Budget Customers

```javascript
const operations = [];
const deliveryGroups = input?.cart?.deliveryGroups ?? [];
const cartTotal = parseFloat(input?.cart?.cost?.subtotalAmount?.amount || 0);

deliveryGroups.forEach((group) => {
  const deliveryOptions = group?.deliveryOptions ?? [];
  
  deliveryOptions.forEach((option) => {
    const handle = option.handle || "";
    const amount = parseFloat(option.cost?.amount || 0);
    
    // Hide shipping over $10 if cart total is under $50
    if (cartTotal < 50 && amount > 10) {
      operations.push({
        deliveryOptionHide: {
          deliveryOptionHandle: handle
        }
      });
    }
  });
});

return operations.length > 0 ? { operations } : NO_CHANGES;
```

---

## Testing

### Local Testing

1. Use the test fixtures in `tests/fixtures/` directory
2. Run tests:
   ```bash
   npm test
   ```

### Testing in Development Store

1. Deploy the function to your development store
2. Create a test order and proceed to checkout
3. Verify that delivery options are modified as expected
4. Check the function logs in your Shopify Partner Dashboard

### Debugging

- Use `console.log()` statements (they appear in function logs)
- Check the GraphQL query returns expected fields
- Verify metafield configuration is correct
- Test with different cart scenarios (different products, prices, locations)

---

## Best Practices

1. **Always check for empty arrays** before processing delivery options
2. **Use case-insensitive matching** for title comparisons
3. **Validate data** before parsing (e.g., check if amount exists before parseFloat)
4. **Return NO_CHANGES** when no operations are needed
5. **Test thoroughly** with different cart configurations
6. **Keep logic simple** - complex logic can slow down checkout
7. **Document your customizations** for future maintenance

---

## Troubleshooting

### Function Not Working

- ✅ Verify function is deployed and activated
- ✅ Check GraphQL query includes all required fields
- ✅ Ensure metafield configuration is correct
- ✅ Review function logs for errors

### Delivery Options Not Hiding

- ✅ Check title/handle matching logic (case sensitivity)
- ✅ Verify delivery options exist in the cart
- ✅ Ensure operations array is not empty
- ✅ Check if other functions are conflicting

### Reordering Not Working

- ✅ Verify index values are within valid range
- ✅ Check if option is already at target position
- ✅ Ensure handle is correct

---

## Additional Resources

- [Shopify Functions Documentation](https://shopify.dev/docs/api/functions)
- [Delivery Customization API Reference](https://shopify.dev/docs/api/functions/reference/delivery-customization)
- [Building Delivery Functions](https://shopify.dev/docs/apps/build/checkout/delivery-shipping/delivery-options/build-function)

---

## Support

For issues or questions:
1. Check the Shopify Functions documentation
2. Review the examples in `cart_delivery_options_transform_run.js`
3. Test with the provided fixtures
4. Check function logs in Partner Dashboard

---

## License

This function is part of your Shopify app and follows your app's license terms.
