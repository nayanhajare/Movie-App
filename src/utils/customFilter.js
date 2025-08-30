/**
 * Custom filter function that mimics JavaScript's built-in filter method
 * This is a custom implementation as required by the assignment
 */
export const MyFilter = (array, callback) => {
  // Input validation
  if (!Array.isArray(array)) {
    throw new Error('MyFilter: First argument must be an array');
  }
  
  if (typeof callback !== 'function') {
    throw new Error('MyFilter: Second argument must be a function');
  }

  const result = [];
  
  // Iterate through the array
  for (let i = 0; i < array.length; i++) {
    // Check if the callback function returns true for this element
    if (callback(array[i], i, array)) {
      result.push(array[i]);
    }
  }
  
  return result;
};

/**
 * Custom map function (bonus utility)
 */
export const MyMap = (array, callback) => {
  if (!Array.isArray(array)) {
    throw new Error('MyMap: First argument must be an array');
  }
  
  if (typeof callback !== 'function') {
    throw new Error('MyMap: Second argument must be a function');
  }

  const result = [];
  
  for (let i = 0; i < array.length; i++) {
    result.push(callback(array[i], i, array));
  }
  
  return result;
};

/**
 * Custom reduce function (bonus utility)
 */
export const MyReduce = (array, callback, initialValue) => {
  if (!Array.isArray(array)) {
    throw new Error('MyReduce: First argument must be an array');
  }
  
  if (typeof callback !== 'function') {
    throw new Error('MyReduce: Second argument must be a function');
  }

  let accumulator = initialValue;
  let startIndex = 0;
  
  // If no initial value is provided, use the first element
  if (initialValue === undefined) {
    if (array.length === 0) {
      throw new Error('MyReduce: Reduce of empty array with no initial value');
    }
    accumulator = array[0];
    startIndex = 1;
  }
  
  for (let i = startIndex; i < array.length; i++) {
    accumulator = callback(accumulator, array[i], i, array);
  }
  
  return accumulator;
};
