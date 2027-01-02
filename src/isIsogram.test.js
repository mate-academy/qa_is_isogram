'use strict';

describe('isIsogram', () => {
  const { isIsogram } = require('./isIsogram');

  it('should be declared', () => {
    expect(isIsogram).toBeInstanceOf(Function);
  });

  it('should return a boolean', () => {
    expect(typeof isIsogram('abc')).toBe('boolean');
  });

  it('should return true for a word with no repeating letters', () => {
    expect(isIsogram('playgrounds')).toBe(true);
  });

  it('should return false for a word with repeating letters', () => {
    expect(isIsogram('look')).toBe(false);
  });

  it('should be case-insensitive', () => {
    expect(isIsogram('Adam')).toBe(false);
  });

  it('should treat the empty string as an isogram', () => {
    expect(isIsogram('')).toBe(true);
  });

  it('should return false when the first and last letters repeat', () => {
    expect(isIsogram('Oops')).toBe(false);
  });

  it('should return true for a single letter', () => {
    expect(isIsogram('a')).toBe(true);
  });
});
