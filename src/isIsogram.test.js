'use strict';

describe('isIsogram', () => {
  const { isIsogram } = require('./isIsogram');

  it(`should be declared`, () => {
    expect(isIsogram).toBeInstanceOf(Function);
  });

  it(`Empty - isogram true`, () => {
    expect(isIsogram('')).toBe(true);
  });

  it(`"playgrounds" - isogram true`, () => {
    expect(isIsogram('playgrounds')).toBe(true);
  });

  it(`"Adam" - isogram false`, () => {
    expect(isIsogram('Adam')).toBe(false);
  });

  it(`"MMMMmaamamaaa" - isogram false`, () => {
    expect(isIsogram('Adam')).toBe(false);
  });

  it(`"Father" - isogram true`, () => {
    expect(isIsogram('Father')).toBe(true);
  });

  it(`"Carbonara" - isogram false`, () => {
    expect(isIsogram('Carbonara')).toBe(false);
  });
});
