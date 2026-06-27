const database = require("./database");
const products = [];

function addProduct(id, name, price, stock) {
    const product = {
        id,
        name,
        price,
        stock
    };
    products.push(product);
    database.saveProduct(product);
    return product;
}

//Buscamos el producto por su ID
function getProductById(id) {
    return products.find(product => product.id === id);
}

//Con esta función vamos a devolver los productos
function getProducts() {
    return products;
}

//Limpieza de todos los productos
function clearProducts() {
    products.length = 0;
}

module.exports = {
    addProduct,
    getProductById,
    getProducts,
    clearProducts
};