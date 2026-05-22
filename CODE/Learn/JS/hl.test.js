const hello = require('./hl');

test('should return Hello world!!!', () => {
    expect(hello()).toBe('Hello world!!!');
});