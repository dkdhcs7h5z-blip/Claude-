import { describe, expect, it } from 'vitest';
import { scaledSize } from './images';

describe('image scaling', () => {
  it('keeps small images and scales large ones to 2400 px on the long edge', () => {
    expect(scaledSize(1200, 800)).toEqual({ w: 1200, h: 800 });
    expect(scaledSize(4032, 3024)).toEqual({ w: 2400, h: 1800 });
    expect(scaledSize(3024, 4032)).toEqual({ w: 1800, h: 2400 });
  });
});
