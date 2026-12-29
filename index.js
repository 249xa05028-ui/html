const products = [
  { id: 1, name: "Laptop", price: 45000, stock: 5 },
  { id: 2, name: "Mouse", price: 500, stock: 10 },
  { id: 3, name: "Keyboard", price: 1500, stock: 8 },
  { id: 4, name: "Monitor", price: 12000, stock: 0 },
  { id: 5, name: "Headphones", price: 2000, stock: 6 }
];
const cart = [];
console.log(products[0].name);
console.log(products.length + " products");

for (let i = 0; i < products.length; i++) {
    if (products[i].stock === false) {
        console.log("Out of stock: " + products[i].name);
    }
}
for (let product of products) {
    console.log(product.name + " - Rs." + product.price);
}
const productNames = products.map(product => product.name);

console.log(productNames);
const affordable = products.filter(product => product.price <= 2000);

for (let product of affordable) {
    console.log(product.name + " - Rs." + product.price);
}
const product1 = products.find(product => product.id === 3);

if (product1 !== undefined) {
    console.log(product1);
} else {
    console.log("Product not found");
}

// Search for ID 100
const product2 = products.find(product => product.id === 100);

if (product2 !== undefined) {
    console.log(product2);
} else {
    console.log("Product not found");
}

const available = products.filter(product => product.stock > 0);

available.forEach(product => {
    console.log(product.name);
});
for (let product of products) {
    const {name, price} = product;
    console.log(name + " - Rs." + price);
}

// Array destructuring
const [first, second] = products;

console.log("First two products: " + first.name + ", " + second.name);
function addToCart(id) {
    const product = products.find(p => p.id === id);

    if (product === undefined) {
        console.log("Product not found");
    }
    else if (product.stock <= 0) {
        console.log("Out of stock");
    }
    else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price
        });

        product.stock--;

        console.log(product.name + " added to cart.");
    }
}

// Function calls
addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);
cart.forEach((item, index) => {
    const {name, price} = item;
    console.log((index + 1) + ". " + name + " - Rs." + price);
});
let total = 0;

// Calculate subtotal
for (let item of cart) {
    total = total + item.price;
}

// Calculate discount
let discount = total * 0.10;

// Calculate final amount
let finalTotal = total - discount;

// Display bill
console.log("Subtotal: Rs." + total.toFixed(2));
console.log("Discount (10%): Rs." + discount.toFixed(2));
console.log("Final total: Rs." + finalTotal.toFixed(2));
products.push({id: 6, name: "Charger", price: 700, stock: 12});

console.log(products.length);
console.log(products[products.length - 1].name);
products.pop();

console.log("Last product removed");
console.log(products.length);
products.unshift({id: 6, name: "Charger", price: 700, stock: 12});

console.log(products[0].name);
console.log(products.length);
products.shift();

console.log("First product removed");
console.log(products.length);
const firstThree = products.slice(0, 3);

console.log(firstThree.map(p => p.name));
console.log("Original length: " + products.length);
products.splice(2, 1);

console.log(products.map(p => p.name));
console.log("Products remaining: " + products.length);
const mouse = products[1];

for (let key in mouse) {
    console.log(key + ": " + mouse[key]);
}
const discountedProducts = products.map(product => ({
    ...product,
    price: product.price * 0.90
}));

discountedProducts.forEach(product => {
    console.log(product.name + ": Rs." + product.price);
});