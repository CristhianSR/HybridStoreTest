const fs = require("fs");
const path = require("path");

function loadTests() {
    const testsFolder = path.join(__dirname, "../tests");
    const files = fs.readdirSync(testsFolder);
   
    files.forEach(file => {
        if (file.endsWith(".test.js")) {
            require(path.join(testsFolder, file));
        }
    });
}
module.exports = loadTests;