const { describe, it } = require("../framework/hybrid");
const expect = require("../framework/expect");

describe("Carrito de compras", () => {
    it("Debe calcular un total simple", () => {
        expect(100 + 50).toBe(150);
    });
});