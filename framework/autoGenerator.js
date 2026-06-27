function generateTest(fn) {

    const parameterNames = fn
        .toString()
        .match(/\((.*?)\)/)[1]
        .split(",")
        .map(param => param.trim());

    const generatedValues = parameterNames.map(name => {

        const lower = name.toLowerCase();

        if (lower.includes("id")) {
            return 1;
        }
        if (lower.includes("name")) {
            return "Producto Demo";
        }
        if (lower.includes("price")) {
            return 100;
        }
        if (lower.includes("stock")) {
            return 10;
        }
        return null;
    });
    return {
        parameters: parameterNames,
        values: generatedValues
    };
}
module.exports = generateTest;