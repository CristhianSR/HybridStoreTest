function createSpy(object, methodName) {
    const originalMethod = object[methodName];
    const calls = [];

    object[methodName] = function (...args) {
        calls.push(args);
        return true;
    };

    return {
        getCalls() {
            return calls;
        },
        called() {
            return calls.length > 0;
        },
        timesCalled() {
            return calls.length;
        },
        restore() {
            object[methodName] = originalMethod;
        }
    };
}
module.exports = createSpy;