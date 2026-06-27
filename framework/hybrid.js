const tests = [];

function describe(title, callback) {
    console.log(`\n ${title}`);
    callback();
}

function it(description, callback) {
    tests.push({
        description,
        callback
    });
}

async function run() {

    let passed = 0;
    let failed = 0;

    console.log("\n==================================");
    console.log("      Framework ejecutándose");
    console.log("==================================");

    for (const test of tests) {

        try {
            await test.callback();
            console.log(` ${test.description}`);
            passed++;
        } catch (error) {
            console.log(`${test.description}`);
            console.log(`${error.message}`);
            failed++;
        }
    }
    console.log("\n==================================");
    console.log(`Total: ${tests.length}`);
    console.log(`Correctas: ${passed}`);
    console.log(`Fallidas: ${failed}`);
    console.log("==================================");
}

module.exports = {
    describe,
    it,
    run
};