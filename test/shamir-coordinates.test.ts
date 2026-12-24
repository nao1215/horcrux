/**
 * The x-coordinate of a share comes straight from the random source. 0 is
 * reserved for the secret, so it is drawn again; every other byte is used as is,
 * which makes all 255 coordinates equally likely.
 */

import * as crypto from 'crypto';
import { split } from '../src/core/shamir/shamir';

jest.mock('crypto', () => {
  const actual = jest.requireActual('crypto');
  return { ...actual, randomBytes: jest.fn(actual.randomBytes) };
});

describe('share x-coordinates', () => {
  it('uses every non-zero byte as is and draws again on zero', () => {
    const bytes = [0, 255, 0, 0, 1, 1, 128];
    const randomBytes = crypto.randomBytes as unknown as jest.Mock;
    bytes.forEach(byte => randomBytes.mockImplementationOnce(() => Buffer.from([byte])));

    const shares = split(new Uint8Array([7]), 3, 2);

    expect(shares.map(share => share.x)).toEqual([255, 1, 128]);
  });
});
