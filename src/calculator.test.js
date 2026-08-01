const calculator = require('./calculator');


test('adds 2 + 3 to equal 5', () => {
    expect(calculator.add(2, 3)).toBe(5);
});
test('subtracts 2 - 1 to equal 1', () => {
    expect(calculator.subtract(2, 1)).toBe(1);
});
test('divides 2 / 2 to equal 1', () => {
    expect(calculator.divide(2, 2)).toBe(1);
});
test('multiply 2 * 2 to equal 4', () => {
    expect(calculator.multiply(2, 2)).toBe(4);
});
