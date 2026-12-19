const flatten = arr => {
  const result = [];

  arr.forEach(item => {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
  });

  return result;
};

console.log(flatten([1, [2, 3], [4, [5, [6]]]]));

console.log(flatten([]));

console.log(flatten([[["a"]], "b"]));