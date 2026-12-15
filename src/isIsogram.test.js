'use strict';

describe('isIsogram', () => {
  const { isIsogram } = require('./isIsogram');

  it(`should be declared`, () => {
    expect(isIsogram).toBeInstanceOf(Function);
  });

  it(`should return 'true' for an empty string`, () => {
    const result = isIsogram('');

    expect(result).toBe(true);
  });

  it(`should return 'true' for a word with no repeating letters`, () => {
    const result = isIsogram('playgrounds');

    expect(result).toBe(true);
  });

  it(`should return 'false' if a letter repeats consecutively`, () => {
    const result = isIsogram('look');

    expect(result).toBe(false);
  });

  it(`should return 'false' if a letter repeats non-consecutively in different cases`, () => {
    const result = isIsogram('Adam');

    expect(result).toBe(false);
  });

  it(`should return 'false' if a letter repeats consecutively in different cases`, () => {
    const result = isIsogram('Oops');

    expect(result).toBe(false);
  });
});
