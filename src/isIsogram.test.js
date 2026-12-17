'use strict';

describe('isIsogram', () => {
  const { isIsogram } = require('./isIsogram');

  it('should be declared', () => {
    expect(isIsogram).toBeInstanceOf(Function);
  });

  it('should return true for an empty string', () => {
    expect(isIsogram('')).toBe(true);
  });

  it('should return true for a single letter', () => {
    expect(isIsogram('a')).toBe(true);
  });

  it('should return true for a word with all unique letters', () => {
    expect(isIsogram('isogram')).toBe(true);
    expect(isIsogram('Dermatoglyphics')).toBe(true);
  });

  it('should return true for unique letters in mixed case', () => {
    expect(isIsogram('PaLm')).toBe(true);
  });

  it('should return false for a word with repeated letters', () => {
    expect(isIsogram('hello')).toBe(false);
  });

  it('should return false for repeated letters in mixed case', () => {
    expect(isIsogram('aba')).toBe(false);
    expect(isIsogram('MoOse')).toBe(false);
  });
});
