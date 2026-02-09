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
};