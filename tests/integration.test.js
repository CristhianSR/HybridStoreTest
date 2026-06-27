const { describe, it } = require("../framework/hybrid");
const expect = require("../framework/expect");
const generateTest = require("../framework/autoGenerator");
const productService = require("../app/productService");

describe("Generador automático", () => {

    it("Debe generar datos automáticamente", () => {
        const generated = generateTest(productService.addProduct);
        expect(generated.values[0]).toBe(1);
        expect(generated.values[1]).toBe("Producto Demo");
        expect(generated.values[2]).toBe(100);
        expect(generated.values[3]).toBe(10);

    });

});