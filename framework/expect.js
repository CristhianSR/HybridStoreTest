function expect(received) {

    return {

        toBe(expected) {
            if (received !== expected) {
                throw new Error(
                    `Se esperaba ${expected}, pero se obtuvo ${received}`
                );
            }
        },
        toEqual(expected) {
            const receivedJSON = JSON.stringify(received);
            const expectedJSON = JSON.stringify(expected);
            if (receivedJSON !== expectedJSON) {
                throw new Error(
                    `Los objetos no son iguales.\nEsperado: ${expectedJSON}\nRecibido: ${receivedJSON}`
                );
            }
        },
        
        toBeTrue() {
            if (received !== true) {
                throw new Error(
                    `Se esperaba true, pero se obtuvo ${received}`
                );
            }
        },

        toBeFalse() {
            if (received !== false) {
                throw new Error(
                    `Se esperaba false, pero se obtuvo ${received}`
                );
            }
        }
    };
}

module.exports = expect;