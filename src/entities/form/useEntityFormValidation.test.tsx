import { act, renderHook } from '@testing-library/react-native';
import { emptyEntityForm } from './entityForm';
import { useEntityFormValidation } from './useEntityFormValidation';
import { EntityFormValues } from '../../types/entity';
import { ApiError } from '../../services/apiError';

const translate = (key: string) => key;

const validForm = (): EntityFormValues => ({
  ...emptyEntityForm(),
  name: 'Ana',
  contact: { email: 'ana@example.com', phone: '' },
});

describe('useEntityFormValidation', () => {
  it('shows a local error after blur and clears it when the value is corrected', async () => {
    const { result, rerender } = await renderHook(
      ({ form }: { form: EntityFormValues }) =>
        useEntityFormValidation(form, translate),
      { initialProps: { form: emptyEntityForm() } },
    );

    expect(result.current.fieldErrors).toEqual({});
    expect(result.current.isValid).toBe(false);

    await act(() => {
      result.current.touchField('name');
    });
    expect(result.current.fieldErrors.name).toBe(
      'entity.form.validations.required',
    );

    await rerender({ form: { ...emptyEntityForm(), name: 'Ana' } });
    expect(result.current.fieldErrors.name).toBeUndefined();
    expect(result.current.isValid).toBe(false);
  });

  it('clears a visible email error as soon as the value is corrected', async () => {
    const { result, rerender } = await renderHook(
      ({ form }: { form: EntityFormValues }) =>
        useEntityFormValidation(form, translate),
      { initialProps: { form: validForm() } },
    );

    await rerender({
      form: { ...validForm(), contact: { email: 'bad-email', phone: '' } },
    });
    expect(result.current.fieldErrors.email).toBeUndefined();
    expect(result.current.isValid).toBe(false);

    await act(() => {
      result.current.touchField('email');
    });
    expect(result.current.fieldErrors.email).toBe(
      'entity.form.validations.email',
    );

    await rerender({
      form: { ...validForm(), contact: { email: '', phone: '' } },
    });
    expect(result.current.fieldErrors.email).toBe(
      'entity.form.validations.required',
    );

    await rerender({ form: validForm() });
    expect(result.current.fieldErrors.email).toBeUndefined();
    expect(result.current.isValid).toBe(true);
  });

  it('revalidates a checked field when a later edit deletes the value', async () => {
    const { result, rerender } = await renderHook(
      ({ form }: { form: EntityFormValues }) =>
        useEntityFormValidation(form, translate),
      { initialProps: { form: validForm() } },
    );

    await rerender({
      form: { ...validForm(), contact: { email: 'bad-email', phone: '' } },
    });
    expect(result.current.fieldErrors.email).toBeUndefined();
    await act(() => {
      result.current.touchField('email');
    });
    await rerender({ form: validForm() });
    expect(result.current.fieldErrors.email).toBeUndefined();

    await rerender({
      form: { ...validForm(), contact: { email: '', phone: '' } },
    });
    expect(result.current.fieldErrors.email).toBe(
      'entity.form.validations.required',
    );
    expect(result.current.isValid).toBe(false);
  });

  it('keeps hydrated edit errors hidden until the first blur', async () => {
    const { result, rerender } = await renderHook(
      ({ form }: { form: EntityFormValues | null }) =>
        useEntityFormValidation(form, translate),
      { initialProps: { form: null as EntityFormValues | null } },
    );

    await rerender({ form: validForm() });
    expect(result.current.fieldErrors).toEqual({});

    await rerender({ form: { ...validForm(), name: '' } });
    expect(result.current.fieldErrors.name).toBeUndefined();
    expect(result.current.isValid).toBe(false);

    await act(() => {
      result.current.touchField('name');
    });
    expect(result.current.fieldErrors.name).toBe(
      'entity.form.validations.required',
    );

    await rerender({ form: validForm() });
    expect(result.current.fieldErrors.name).toBeUndefined();
    expect(result.current.isValid).toBe(true);
  });

  it('places API errors on the field', async () => {
    const { result } = await renderHook(() =>
      useEntityFormValidation(validForm(), translate),
    );

    await act(() => {
      result.current.applyApiError(
        new ApiError(422, ['contact.email email must be an email']),
      );
    });

    expect(result.current.fieldErrors.email).toBe(
      'contact.email email must be an email',
    );

    await act(() => {
      result.current.clearApiFieldError('email');
      result.current.clearApiFieldError('score');
    });
    expect(result.current.fieldErrors.email).toBeUndefined();
  });

  it('keeps unmapped API errors at form level', async () => {
    const { result } = await renderHook(() =>
      useEntityFormValidation(null, translate),
    );

    expect(result.current.isValid).toBe(false);

    await act(() => {
      result.current.applyApiError(new Error('put failed'));
      result.current.touchField('name');
      result.current.touchAllFields();
      result.current.setFormErrors(['x']);
      result.current.clearFormErrors();
    });
    expect(result.current.formErrors).toEqual([]);
  });
});
