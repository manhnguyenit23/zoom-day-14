const products = [
  { name: "Áo thun", price: 150000, category: "thời trang" },
  { name: "Tai nghe", price: 450000, category: "điện tử" },
  { name: "Quần jean", price: 350000, category: "thời trang" },
  { name: "Chuột không dây", price: 250000, category: "điện tử" },
];

const getNames = products => products.map(product => product.name);
console.log(getNames(products));

const getByCategory = (products, category) => (
  products.filter(product => product.category === category)
);
console.log(getByCategory(products, "điện tử"));

const getTotalPrice = products => (
  products.reduce((total, product) => total + product.price, 0)
);
console.log(getTotalPrice(products));

const applyDiscount = (products, percent) => (
  products.map(product => ({
    ...product,
    price: product.price * (1 - percent / 100)
  }))
);
console.log(applyDiscount(products, 10));