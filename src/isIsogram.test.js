'use strict';

const { isIsogram } = require('./isIsogram');

describe('isIsogram', () => {
  test('should return true for unique letters', () => {
    expect(isIsogram('playgrounds')).toBe(true);
  });

  test('should return false for repeated letters', () => {
    expect(isIsogram('look')).toBe(false);
  });

  test('should ignore letter case', () => {
    expect(isIsogram('Adam')).toBe(false);
  });

  test('should return true for an empty string', () => {
    expect(isIsogram('')).toBe(true);
  });

  test('should detect uppercase duplicates', () => {
    expect(isIsogram('Oops')).toBe(false);
  });

  test('should detect mixed-case duplicates', () => {
    expect(isIsogram('aAbB')).toBe(false);
  });

  test('should return true for a single letter', () => {
    expect(isIsogram('A')).toBe(true);
  });

  test('should handle uppercase letters', () => {
    expect(isIsogram('WORLD')).toBe(true);
  });

  test('should detect first and last letter duplicates', () => {
    expect(isIsogram('radar')).toBe(false);
  });

  test('should handle mixed-case unique letters', () => {
    expect(isIsogram('AbCdEf')).toBe(true);
  });
});
