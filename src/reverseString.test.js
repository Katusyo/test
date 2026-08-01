const reverse = require('./reverseString');

test('takes a string and returns it reversed.', () => {
    expect(reverse("hello")).toBe("olleh");
});