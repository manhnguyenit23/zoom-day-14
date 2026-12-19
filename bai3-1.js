const capitalizeWords = str => {
  return str
    .trim()
    .split(/\s+/)
    .map(word =>
      word.slice(0, 1).toUpperCase() +
      word.slice(1).toLowerCase()
    )
    .join(" ");
};

console.log(capitalizeWords("xin chào   các bạn"));
console.log(capitalizeWords("  hỌC lẬP TRÌNH "));
console.log(capitalizeWords(""));