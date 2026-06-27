const loadTests = require("./framework/integration");
const { run } = require("./framework/hybrid");

loadTests();

run();