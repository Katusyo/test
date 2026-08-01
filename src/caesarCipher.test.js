const caesar = require('./caesarCipher');

test('takes a string and returns it shifted by the given amount.', () => {
    expect(caesar("Hello, World!", 3)).toBe("Khoor, Zruog!");
});