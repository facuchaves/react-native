import { ApiError } from './apiError';
import {
  fieldFromApiMessage,
  mapApiErrorToFields,
  mapApiMessagesToFields,
} from './apiFieldErrors';

describe('apiFieldErrors', () => {
  it('maps API messages to form fields', () => {
    expect(fieldFromApiMessage('contact.email email must be an email')).toBe(
      'email',
    );
    expect(fieldFromApiMessage('score must not be less than 0')).toBe('score');
    expect(fieldFromApiMessage('network down')).toBeUndefined();
  });

  it('keeps unmapped messages at form level', () => {
    expect(
      mapApiMessagesToFields([
        'name must be a string',
        'name should not be empty',
        'Entity with id 1 not found',
      ]),
    ).toEqual({
      fieldErrors: { name: 'name must be a string' },
      formErrors: ['Entity with id 1 not found'],
    });
  });

  it('maps ApiError instances', () => {
    expect(
      mapApiErrorToFields(
        new ApiError(422, ['score must not be greater than 100']),
      ).fieldErrors.score,
    ).toBe('score must not be greater than 100');
  });
});
