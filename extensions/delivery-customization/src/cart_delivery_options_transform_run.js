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

  // ============================================================================
  // OPTION 1: HIDING DELIVERY OPTIONS
  // ============================================================================
  // Use these examples to hide delivery options based on various criteria

  // // Example 1.1: Hide delivery options by TITLE (contains keyword)
  // // Use case: Hide options with "Free" in the title
  // /** @type {CartDeliveryOptionsTransformRunResult['operations']} */
  // const operations = [];
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];
  // 
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
  //   if (deliveryOptions.length === 0) return;
  //   
  //   deliveryOptions.forEach((option) => {
  //     const title = option.title || "";
  //     const handle = option.handle || "";
  //     
  //     // Hide if title contains "Free" (case-insensitive)
  //     if (title.toLowerCase().includes("free")) {
  //       operations.push({
  //         deliveryOptionHide: {
  //           deliveryOptionHandle: handle
  //         }
  //       });
  //     }
  //   });
  // });
  // 
  // if (operations.length === 0) return NO_CHANGES;
  // return { operations };

  // // Example 1.2: Hide delivery options by PRICE (cost threshold)
  // // Use case: Hide options that cost more than $15
  // /** @type {CartDeliveryOptionsTransformRunResult['operations']} */
  // const operations = [];
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];
  // 
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
  //   if (deliveryOptions.length === 0) return;
  //   
  //   deliveryOptions.forEach((option) => {
  //     const handle = option.handle || "";
  //     const amount = parseFloat(option.cost?.amount || 0);
  //     
  //     // Hide if cost is greater than $15
  //     if (amount > 15) {
  //       operations.push({
  //         deliveryOptionHide: {
  //           deliveryOptionHandle: handle
  //         }
  //       });
  //     }
  //   });
  // });
  // 
  // if (operations.length === 0) return NO_CHANGES;
  // return { operations };

  // // Example 1.3: Hide FASTEST delivery options (by keywords)
  // // Use case: Hide express/priority shipping options
  // /** @type {CartDeliveryOptionsTransformRunResult['operations']} */
  // const operations = [];
  // const fastKeywords = ["express", "overnight", "next day", "same day", "priority", "expedited", "rush"];
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];
  // 
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
  //   if (deliveryOptions.length === 0) return;
  //   
  //   deliveryOptions.forEach((option) => {
  //     const title = (option.title || "").toLowerCase();
  //     const code = (option.code || "").toLowerCase();
  //     const description = (option.description || "").toLowerCase();
  //     const handle = option.handle || "";
  //     
  //     // Check if it's a fast delivery option
  //     const isFast = fastKeywords.some((/** @type {string} */ keyword) => 
  //       title.includes(keyword) || code.includes(keyword) || description.includes(keyword)
  //     );
  //     
  //     if (isFast) {
  //       operations.push({
  //         deliveryOptionHide: {
  //           deliveryOptionHandle: handle
  //         }
  //       });
  //     }
  //   });
  // });
  // 
  // if (operations.length === 0) return NO_CHANGES;
  // return { operations };

  // ============================================================================
  // OPTION 2: REORDERING DELIVERY OPTIONS
  // ============================================================================
  // Use these examples to change the order of delivery options

  // // Example 2.1: Reorder by PRICE (Most expensive → Cheapest)
  // // Use case: Show expensive shipping options first
  // /** @type {CartDeliveryOptionsTransformRunResult['operations']} */
  // const operations = [];
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];
  // 
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
  //   if (deliveryOptions.length === 0) return;
  //   
  //   // Create array of delivery options with their prices
  //   const optionsWithPrices = deliveryOptions.map((option, index) => ({
  //     handle: option.handle,
  //     price: parseFloat(option.cost.amount),
  //     originalIndex: index
  //   }));
  //   
  //   // Sort by price in descending order (highest price first)
  //   const sortedOptions = [...optionsWithPrices].sort((a, b) => b.price - a.price);
  //   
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
  // 
  // if (operations.length === 0) return NO_CHANGES;
  // return { operations };

  // // Example 2.2: Move specific option to FIRST position (by title keyword)
  // // Use case: Move "Express" shipping to the top
  // /** @type {CartDeliveryOptionsTransformRunResult['operations']} */
  // const operations = [];
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];
  // 
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
  //   if (deliveryOptions.length === 0) return;
  //   
  //   deliveryOptions.forEach((option, currentIndex) => {
  //     const title = option.title || "";
  //     const handle = option.handle || "";
  //     
  //     // Move "Express" to position 0 (first)
  //     if (title.toLowerCase().includes("express")) {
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
  // 
  // if (operations.length === 0) return NO_CHANGES;
  // return { operations };

  // // Example 2.3: Move specific option to CUSTOM position (by exact title)
  // // Use case: Move "Standard Shipping" to position 2 (third position)
  // /** @type {CartDeliveryOptionsTransformRunResult['operations']} */
  // const operations = [];
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];
  // const titleToMove = "Standard Shipping"; // Exact title to match
  // const targetPosition = 2; // 0 = first, 1 = second, 2 = third, etc.
  // 
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
  //   if (deliveryOptions.length === 0) return;
  //   
  //   deliveryOptions.forEach((option, currentIndex) => {
  //     const title = option.title || "";
  //     const handle = option.handle || "";
  //     
  //     // Move if title matches exactly (case-insensitive)
  //     if (title.toLowerCase() === titleToMove.toLowerCase()) {
  //       if (currentIndex !== targetPosition) {
  //         operations.push({
  //           deliveryOptionMove: {
  //             deliveryOptionHandle: handle,
  //             index: targetPosition
  //           }
  //         });
  //       }
  //     }
  //   });
  // });
  // 
  // if (operations.length === 0) return NO_CHANGES;
  // return { operations };

  // ============================================================================
  // OPTION 3: RENAMING DELIVERY OPTIONS
  // ============================================================================
  // Use these examples to rename delivery options

  // // Example 3.1: Rename delivery option by TITLE
  // // Use case: Rename "Standard" to "Standard Shipping (3-5 days)"
  // /** @type {CartDeliveryOptionsTransformRunResult['operations']} */
  // const operations = [];
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];
  // 
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
  //   if (deliveryOptions.length === 0) return;
  //   
  //   deliveryOptions.forEach((option) => {
  //     const title = option.title || "";
  //     const handle = option.handle || "";
  //     
  //     // Rename "Standard" to include delivery timeframe
  //     if (title.toLowerCase().includes("standard")) {
  //       operations.push({
  //         deliveryOptionRename: {
  //           deliveryOptionHandle: handle,
  //           title: "Standard Shipping (3-5 business days)"
  //         }
  //       });
  //     }
  //   });
  // });
  // 
  // if (operations.length === 0) return NO_CHANGES;
  // return { operations };

  // // Example 3.2: Rename FREE shipping options
  // // Use case: Add "FREE" prefix to zero-cost options
  // /** @type {CartDeliveryOptionsTransformRunResult['operations']} */
  // const operations = [];
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];
  // 
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
  //   if (deliveryOptions.length === 0) return;
  //   
  //   deliveryOptions.forEach((option) => {
  //     const title = option.title || "";
  //     const handle = option.handle || "";
  //     const amount = parseFloat(option.cost?.amount || 0);
  //     
  //     // Add "FREE" prefix if cost is $0
  //     if (amount === 0 && !title.toLowerCase().includes("free")) {
  //       operations.push({
  //         deliveryOptionRename: {
  //           deliveryOptionHandle: handle,
  //           title: `FREE ${title}`
  //         }
  //       });
  //     }
  //   });
  // });
  // 
  // if (operations.length === 0) return NO_CHANGES;
  // return { operations };

  // // Example 3.3: Rename EXPRESS options with delivery time
  // // Use case: Add estimated delivery time to express options
  // /** @type {CartDeliveryOptionsTransformRunResult['operations']} */
  // const operations = [];
  // const deliveryGroups = input?.cart?.deliveryGroups ?? [];
  // 
  // deliveryGroups.forEach((group) => {
  //   const deliveryOptions = group?.deliveryOptions ?? [];
  //   if (deliveryOptions.length === 0) return;
  //   
  //   deliveryOptions.forEach((option) => {
  //     const title = option.title || "";
  //     const handle = option.handle || "";
  //     
  //     // Add delivery time to express options
  //     if (title.toLowerCase().includes("express")) {
  //       operations.push({
  //         deliveryOptionRename: {
  //           deliveryOptionHandle: handle,
  //           title: `${title} (Next Day Delivery)`
  //         }
  //       });
  //     }
  //   });
  // });
  // 
  // if (operations.length === 0) return NO_CHANGES;
  // return { operations };

  // ============================================================================
  // ACTIVE IMPLEMENTATION
  // ============================================================================
  // Uncomment one of the examples above or write your custom logic here
  };