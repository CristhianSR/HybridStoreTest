const { describe, it } = require("../framework/hybrid");
const expect = require("../framework/expect");
const productService = require("../app/productService");

describe("Gestión de productos", () => {

    const database = require("../app/database");
    const createSpy = require("../framework/spy");
    it("Debe agregar un producto", () => {

        productService.clearProducts();

        const product = productService.addProduct(
            1,
            "Laptop",
            800,
            10
        );

        expect(product.name).toBe("Laptop");
        expect(product.price).toBe(800);
    });

    it("Debe buscar un producto por ID", () => {
        productService.clearProducts();
        productService.addProduct(
            2,
            "Mouse",
            25,
            30
        );

        const product = productService.getProductById(2);
        expect(product.name).toBe("Mouse");

    });

    it("Debe registrar una llamada al guardar un producto", () => {
        productService.clearProducts();
        const spy = createSpy(database, "saveProduct");
        productService.addProduct(
            3,
            "Monitor",
            250,
            5
        );
        expect(spy.called()).toBeTrue();
        expect(spy.timesCalled()).toBe(1);
        spy.restore();

    });
});