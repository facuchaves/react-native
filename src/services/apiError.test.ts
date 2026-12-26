import {
  ApiError,
  getApiErrorMessages,
  messagesFromResponseBody,
} from './apiError';

describe('apiError', () => {
  it('reads ApiError messages', () => {
    expect(getApiErrorMessages(new ApiError(400, ['name required']))).toEqual([
      'name required',
    ]);
  });

  it('reads generic Error messages', () => {
    expect(getApiErrorMessages(new Error('network'))).toEqual(['network']);
  });

  it('falls back for unknown errors', () => {
    expect(getApiErrorMessages('boom')).toEqual([
      'An unexpected error ocurrs ... Try it later.',
    ]);
  });

  it('parses Nest message bodies', () => {
    expect(messagesFromResponseBody({ message: ['a', 'b'] })).toEqual(['a', 'b']);
    expect(messagesFromResponseBody({ message: 'nope' })).toEqual(['nope']);
    expect(messagesFromResponseBody(null)).toEqual([]);
  });
});
