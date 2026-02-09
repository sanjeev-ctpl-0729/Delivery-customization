// @ts-check

/**
 * @typedef {import("../generated/api").CartDeliveryOptionsTransformRunInput} CartDeliveryOptionsTransformRunInput
 * @typedef {import("../generated/api").CartDeliveryOptionsTransformRunResult} CartDeliveryOptionsTransformRunResult
 */

/**
 * @type {CartDeliveryOptionsTransformRunResult}
 */
const NO_CHANGES = {
  operations: [],
};

/**
 * @param {CartDeliveryOptionsTransformRunInput} input
 * @returns {CartDeliveryOptionsTransformRunResult}
 */
export function cartDeliveryOptionsTransformRun(input) {
  const configuration = input?.deliveryCustomization?.metafield?.jsonValue ?? {};

  // // 1. Sorting delivery options (Most expensive → Cheapest)
  // const operations = [];

  // // Get all delivery groups
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];

  // // Process each delivery group
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
    
  //   if (deliveryOptions.length === 0) {
  //     return;
  //   }

  //   // Create array of delivery options with their prices
  //   const optionsWithPrices = deliveryOptions.map((option, index) => ({
  //     handle: option.handle,
  //     price: parseFloat(option.cost.amount),
  //     originalIndex: index
  //   }));

  //   // Sort by price in descending order (highest price first, lowest price last)
  //   const sortedOptions = [...optionsWithPrices].sort((a, b) => b.price - a.price);

  //   // Create move operations for options that need to be reordered
  //   sortedOptions.forEach((option, targetIndex) => {
  //     if (option.originalIndex !== targetIndex) {
  //       operations.push({
  //         deliveryOptionMove: {
  //           deliveryOptionHandle: option.handle,
  //           index: targetIndex
  //         }
  //       });
  //     }
  //   });
  // });

  // if (operations.length === 0) {
  //   return NO_CHANGES;
  // }

  // return {
  //   operations
  // };

  // // 2. Hide delivery options with title "Free"
  // /** @type {CartDeliveryOptionsTransformRunResult['operations']} */
  // const operations = [];

  // // Get all delivery groups
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];

  // // Process each delivery group
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
    
  //   if (deliveryOptions.length === 0) {
  //     return;
  //   }

  //   // Check each delivery option
  //   deliveryOptions.forEach((option) => {
  //     const title = option.title || "";
  //     const handle = option.handle || "";

  //     // Check if title contains "Free", "Express", "Air Shipping" (case-insensitive)
  //     if (title.toLowerCase().includes("free")) {
  //       operations.push({
  //         deliveryOptionHide: {
  //           deliveryOptionHandle: handle
  //         }
  //       });
  //     }
  //   });
  // });

  // if (operations.length === 0) {
  //   return NO_CHANGES;
  // }

  // return {
  //   operations
  // };

  // // 3. Hide delivery options with cost greater than $10
  // /** @type {CartDeliveryOptionsTransformRunResult['operations']} */
  // const operations = [];

  // // Get all delivery groups
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];

  // // Process each delivery group
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
    
  //   if (deliveryOptions.length === 0) {
  //     return;
  //   }

  //   // Check each delivery option
  //   deliveryOptions.forEach((option) => {
  //     const handle = option.handle || "";
  //     const amount = parseFloat(option.cost?.amount || 0);

  //     // Hide if cost is greater than $10
  //     if (amount > 15) {
  //       operations.push({
  //         deliveryOptionHide: {
  //           deliveryOptionHandle: handle
  //         }
  //       });
  //     }
  //   });
  // });

  // if (operations.length === 0) {
  //   return NO_CHANGES;
  // }

  // return {
  //   operations
  // };

  // // 5. Custom Reorder delivery options - move "Express" to first position
  // /** @type {CartDeliveryOptionsTransformRunResult['operations']} */
  // const operations = [];

  // // Get all delivery groups
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];

  // // Process each delivery group
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
    
  //   if (deliveryOptions.length === 0) {
  //     return;
  //   }

  //   // Find delivery options with "Express" in the title and move to position 0
  //   deliveryOptions.forEach((option, currentIndex) => {
  //     const title = option.title || "";
  //     const handle = option.handle || "";

  //     // Check if title contains "Express" (case-insensitive)
  //     if (title.toLowerCase().includes("express")) {
  //       // Only move if it's not already at position 0
  //       if (currentIndex !== 0) {
  //         operations.push({
  //           deliveryOptionMove: {
  //             deliveryOptionHandle: handle,
  //             index: 0
  //           }
  //         });
  //       }
  //     }
  //   });
  // });

  // if (operations.length === 0) {
  //   return NO_CHANGES;
  // }

  // return {
  //   operations
  // };
};